"""Synthetic generated-tar regression, no source copying or chmod."""
import gzip
import importlib.util
import io
import pathlib
import tarfile
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('normalize_pack', pathlib.Path(__file__).resolve().parents[1] / 'scripts/normalize-pack.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class PackModes(unittest.TestCase):
    def test_permission_variants_have_identical_sri_input(self):
        outputs = []
        with tempfile.TemporaryDirectory(prefix='brick-pack-mode-') as directory:
            for mode in (0o600, 0o644):
                path = pathlib.Path(directory) / f'{mode}.tgz'
                with tarfile.open(path, 'w:gz') as archive:
                    item = tarfile.TarInfo('package/package.json')
                    item.mode = mode; item.size = 3
                    archive.addfile(item, io.BytesIO(b'{}\n'))
                module.normalize(path)
                outputs.append(path.read_bytes())
                with tarfile.open(path, 'r:gz') as archive:
                    self.assertEqual(archive.getmembers()[0].mode, 0o644)
                    self.assertEqual(archive.extractfile(archive.getmembers()[0]).read(), b'{}\n')
        self.assertEqual(outputs[0], outputs[1])

if __name__ == '__main__':
    unittest.main()
