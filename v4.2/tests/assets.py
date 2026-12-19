"""Audit the V4.2 references and archive candidates without deleting anything."""
from pathlib import Path
import os, re, sys, xml.etree.ElementTree as ET

app = Path(__file__).resolve().parents[1]
repo = app.parent
files = [app/'index.html', *sorted((app/'js').glob('*.js')), *sorted((app/'css').glob('*.css'))]
source = '\n'.join(f.read_text() for f in files)
expected = set(re.findall(r'assets/[A-Za-z0-9_./-]+\.(?:webp|png|svg)', source))
keys = re.search(r'const thaneDocuments=(.+)', source).group(1)
deeds = re.findall(r"'([a-z-]+)'", keys)
assert len(set(deeds)) == 16, 'Unvollständige Zuordnung der Jarls'
expected.update('assets/documents/thane/'+key+'.png' for key in deeds)
# JSON references these dynamically. Reserve the known family even in empty saves.
expected.update('assets/portraits/'+key+'.webp' for key in
                ['marcus-varro','camilla-valerius','sia','lucia','mikayla','sofie','lorana'])
# Original signature is reserved even when a document embeds a copy.
expected.add('assets/signatures/marcus-varro.svg')
if '--paths' in sys.argv:
    print('\n'.join(sorted(expected)))
    sys.exit(0)

from PIL import Image
assets = {p.relative_to(repo).as_posix() for p in (repo/'assets').rglob('*')
          if p.suffix.lower() in {'.png','.webp','.svg','.jpg','.jpeg','.gif'}}
errors = ['Fehlt: '+p for p in sorted(expected-assets)]
for path in sorted(assets):
    try:
        if path.endswith('.svg'):
            assert ET.parse(repo/path).getroot().tag.split('}')[-1]=='svg'
        else:
            with Image.open(repo/path) as image:
                image.verify()
            with Image.open(repo/path) as image:
                image.load()
                assert image.width and image.height
    except Exception as exc:
        errors.append(f'{path}: {exc}')
unused = sorted(assets-expected)
report = ['## Bildprüfung V4.2',f'{len(assets)} Bilder · {len(errors)} Fehler · {len(unused)} ohne direkten Verweis',
          '', *errors, '', '### Kandidaten zur Prüfung', 'Ältere Versionen oder weitere Spielstände können diese Bilder benötigen.', '',
          *['- `'+path+'`' for path in unused]]
print('\n'.join(report))
if os.getenv('GITHUB_STEP_SUMMARY'):
    with open(os.environ['GITHUB_STEP_SUMMARY'],'a') as summary:
        print('\n'.join(report),file=summary)
if errors:
    sys.exit(1)
