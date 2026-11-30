"""v4: cloud build evidence checks and bounded packaging, not independent approval.
Product destination: scripts/ci/prepare-delivery.py. No source copying or external calls.
"""
import gzip
import hashlib
import io
import json
import os
import pathlib
import re
import stat
import tarfile

def require(condition, message):
    if not condition:
        raise RuntimeError(message)

def digest(body):
    return hashlib.sha256(body).hexdigest()

def load(name):
    p = pathlib.Path(name)
    require(p.is_file() and not p.is_symlink(), 'missing/unsafe evidence: ' + name)
    require(p.stat().st_size <= 32 * 1024**2, 'oversize evidence')
    return json.loads(p.read_text(encoding='utf8'))

sha = os.environ['SOURCE_SHA']
require(re.fullmatch('[0-9a-f]{40}', sha), 'invalid execution SHA')
lock_hash = digest(pathlib.Path('package-lock.json').read_bytes())
bundle = load('artifacts/bundle-evidence.json')
final = load('artifacts/final-output-manifest.json')
coverage = load('artifacts/site-coverage.json')
require(bundle['lockSha256'] == lock_hash, 'lock drift')
for key in ('forbiddenModules', 'assetFindings', 'missingLicensePackages'):
    require(bundle[key] == [], 'failed build evidence: ' + key)
require({x['slot'] for x in bundle['sourceSlots'] if x['present']} >= {'Logo', 'HeroTitle'}, 'project slots absent')
require(len(bundle['moduleNames']) > 0 and len(bundle['packages']) > 0, 'empty module evidence')
for package in bundle['packages']:
    require(package['files'], 'missing license inputs')
    for item in package['files']:
        p = pathlib.Path(item['path'])
        require(not p.is_absolute() and '..' not in p.parts and p.parts[0] in ('packages', 'node_modules'), 'unsafe license path')
        require(all(not pathlib.Path(*p.parts[:i]).is_symlink() for i in range(1, len(p.parts)+1)), 'license link')
        require(p.is_file() and digest(p.read_bytes()) == item['sha256'], 'license drift')
require(coverage['forbiddenImports'] == [] and coverage['runtimeProviderLoaded'], 'site checks failed')
require(len(coverage['buttonPublicExamples']) == 16, 'public examples missing')
expected = {r['path']: r for r in final['files']}
require(len(expected) == len(final['files']), 'duplicate manifest path')
root = pathlib.Path('dist/site')
require(root.is_dir() and not root.is_symlink(), 'unsafe dist')
secret_patterns = [rb'-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----', rb'(?:github_pat_|gh[pousr]_)[A-Za-z0-9_]{20,}',
                   rb'AKIA[A-Z0-9]{16}', rb'https?://[^\s/:]+:[^\s/@]+@']
asset_patterns = [rb'Alibaba-PuHuiTi', rb'data:(?:font/|application/(?:font|x-font))',
                  rb'mdn\.alipayobjects\.com|gw\.alipayobjects\.com', rb'<audio\b']
rows = []
bodies = {}
total = 0
for p in sorted(root.rglob('*')):
    s = p.lstat()
    rel = p.relative_to(root).as_posix()
    require(not stat.S_ISLNK(s.st_mode) and not (s.st_mode & 0o7000), 'unsafe type/mode: ' + rel)
    require(all(not x.startswith('.') for x in p.relative_to(root).parts), 'hidden path')
    if stat.S_ISDIR(s.st_mode):
        continue
    require(stat.S_ISREG(s.st_mode) and s.st_nlink == 1 and s.st_size <= 8*1024**2, 'unsafe file: ' + rel)
    require(p.suffix.lower() not in ('.key', '.pem', '.map', '.woff', '.woff2', '.ttf', '.otf'), 'unadmitted asset: ' + rel)
    body = p.read_bytes()
    total += len(body)
    require(total <= 64*1024**2, 'expanded size limit')
    require(not any(re.search(x, body, re.I) for x in secret_patterns), 'secret pattern at ' + rel)
    if p.suffix in ('.js', '.css', '.html'):
        require(not any(re.search(x, body, re.I) for x in asset_patterns), 'asset pattern at ' + rel)
    row = {'path': rel, 'size': len(body), 'sha256': digest(body)}
    require(expected.get(rel) == row, 'final evidence drift: ' + rel)
    rows.append(row)
    bodies[rel] = body
require(0 < len(rows) <= 200 and set(bodies) == set(expected), 'file set drift/limit')
require({'index.html', 'THIRD_PARTY_NOTICES.txt'} <= set(bodies), 'missing index/NOTICE')
require(len(bodies['THIRD_PARTY_NOTICES.txt']) > 0, 'empty NOTICE')
require(final['notice'] == expected['THIRD_PARTY_NOTICES.txt'], 'NOTICE evidence drift')
# Retain exact upstream asset comparison performed by bundle-evidence.mjs; no guessed approval file.
out = pathlib.Path('delivery')
out.mkdir(exist_ok=False)
target = out / 'brick-site.tar.gz'
with target.open('xb') as raw:
    with gzip.GzipFile(filename='', mode='wb', fileobj=raw, mtime=0) as zipped:
        with tarfile.open(fileobj=zipped, mode='w') as archive:
            for row in rows:
                info = tarfile.TarInfo(row['path'])
                info.size = row['size']; info.mode = 0o644; info.mtime = 0
                archive.addfile(info, io.BytesIO(bodies[row['path']]))
require(target.stat().st_size <= 64*1024**2, 'compressed size limit')
record = {'source_sha': sha, 'run_id': os.environ['RUN_ID'], 'lock_sha256': lock_hash,
          'tar_sha256': digest(target.read_bytes()), 'node': '24.22.2', 'npm': '11.19.1',
          'files': rows, 'billing_decision_ref': os.environ['BILLING_DECISION_REF'],
          'module_evidence_sha256': digest(pathlib.Path('artifacts/bundle-evidence.json').read_bytes()),
          'limitations': ['author machine checks, not independent legal/secret/browsing acceptance',
                          'pattern scan is not proof of absence of every secret']}
text = json.dumps(record, ensure_ascii=False, indent=2) + '\n'
require(len(text.encode()) <= 5*1024**2, 'metadata limit')
(out / 'manifest-provenance.json').write_text(text, encoding='utf8')
print('tar_sha256=' + record['tar_sha256'])
