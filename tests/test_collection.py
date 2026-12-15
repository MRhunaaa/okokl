"""Fast integrity checks without dependencies or network."""
from pathlib import Path
import hashlib, json, sys, unittest
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root))
import download, studio

class Collection(unittest.TestCase):
    def test_downloader(self):
        body=(root/'manifest.json').read_bytes()
        self.assertEqual(hashlib.sha256(body).hexdigest(),download.MANIFEST_SHA)
        for group in download.GROUPS.values():
            self.assertTrue(set(group)<=studio.ITEMS.keys())
        for key in ('clockwork','tide','previews'):
            self.assertEqual(set(download.GROUPS[key]),set(studio.MOVIES[key]))

    def test_paths(self):
        sums={n:h for h,n in (x.split('  ',1) for x in (root/'SHA256SUMS').read_text().splitlines())}
        self.assertEqual(sums,{k:v['sha256'] for k,v in studio.ITEMS.items()})
        seen=set()
        for key,entry in studio.ITEMS.items():
            self.assertEqual(Path(key).name,key)
            for part in entry['files']:
                self.assertTrue((root/part).resolve().is_relative_to(root))
                self.assertNotIn(part,seen)
                seen.add(part)
            self.assertEqual(sum((root/p).stat().st_size for p in entry['files']), entry['bytes'])
        for folder in ['archives','masters']:
            self.assertFalse({p.relative_to(root).as_posix() for p in (root/folder).glob('*')}-seen)

    def test_screens(self):
        for d in ('clockwork','tide'):
            data=json.loads((root/d/'review.json').read_text())
            clean,sub=[data[k] for k in studio.MOVIES[d]]
            self.assertEqual(sub['aac_sha256'],clean['aac_sha256'])
            for cut in (clean,sub):
                self.assertEqual((cut['width'],cut['height'],cut['decoded'],cut['r_frame_rate']),(1080,1920,2700,'60/1'))
            self.assertEqual(data['captions']['timing_difference_frames'],[])
            self.assertLessEqual(data['captions']['max_words'],5)
            self.assertTrue(all(t['passed'] for t in json.loads((root/d/'contacts.json').read_text()).values()))
if __name__=='__main__':unittest.main()
