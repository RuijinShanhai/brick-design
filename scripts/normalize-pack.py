"""Canonicalize only this run's npm-generated consumer tar, never source files.

npm 11.19.1 fixes timestamps but preserves input read/write modes. Git records
only the executable bit. This package has no executable members: use 0644.
"""
import gzip
import io
import pathlib
import tarfile

def normalize(path):
    path = pathlib.Path(path)
    if path.is_symlink() or not path.is_file():
        raise ValueError('unsafe generated pack')
    rows = []
    with tarfile.open(path, 'r:gz') as archive:
        for item in archive.getmembers():
            parts = pathlib.PurePosixPath(item.name).parts
            if not item.isfile() or not parts or parts[0] != 'package' or '..' in parts or item.size > 8 * 1024**2:
                raise ValueError('unsafe npm member')
            rows.append((item.name, archive.extractfile(item).read()))
    if len({name for name, _ in rows}) != len(rows) or sum(len(body) for _, body in rows) > 64 * 1024**2:
        raise ValueError('duplicate/oversize npm pack')
    output = io.BytesIO()
    with gzip.GzipFile(fileobj=output, mode='wb', filename='', mtime=0, compresslevel=9) as zipped:
        with tarfile.open(fileobj=zipped, mode='w', format=tarfile.USTAR_FORMAT) as archive:
            for name, body in sorted(rows):
                item = tarfile.TarInfo(name)
                item.size = len(body)
                item.mode = 0o644
                item.mtime = 499162500
                archive.addfile(item, io.BytesIO(body))
    path.write_bytes(output.getvalue())

if __name__ == '__main__':
    normalize('tests/consumer/shanhaife-brick-ui-0.0.0-candidate.0.tgz')
