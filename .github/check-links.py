"""Check document-local links without fetching other repositories."""
import re
import subprocess
from pathlib import Path
from urllib.parse import unquote

root = Path(__file__).resolve().parents[1]
paths = subprocess.check_output(
    ['git', 'ls-files', '-co', '--exclude-standard', '-z'], cwd=root
).decode().split('\0')
files = {root / path for path in paths if path and (root / path).is_file()}
automation = root / '.github'
dirs = {d for f in files if not f.is_relative_to(automation)
        for d in f.parents if d.is_relative_to(root)}
errors = [str(d / 'README.md') for d in dirs if d / 'README.md' not in files]
for file in files:
    if file.parent == automation and file.name.lower().split('.')[0] == 'readme':
        errors.append(f'{file.relative_to(root)} shadows the project overview. Use .github/AUTOMATION.md.')
pages = {p: p.read_text() for p in files if p.suffix == '.md'}
anchors = {
    p: {re.sub(r'[^\w\- ]', '', h.strip().lower()).replace(' ', '-')
        for h in re.findall(r'^#+ (.+)', text, re.M)}
    for p, text in pages.items()
}
count = 0
for page, content in pages.items():
    for match in re.finditer(r'\]\(([^)\n]+)\)|(?:src|href)="([^"\n]+)"', content):
        raw = unquote(match[1] or match[2])
        if ':' in raw or raw.startswith('//'):
            continue
        path, _, anchor = raw.partition('#')
        target = (page.parent / path).resolve() if path else page
        count += 1
        if (target not in files and target not in dirs) or (
            anchor and target in pages and anchor not in anchors[target]
        ):
            errors.append(f'{page.relative_to(root)} -> {raw}')
if errors:
    raise SystemExit('\n'.join(sorted(errors)))
print(f'{len(pages)} pages, {count} internal links, {len(dirs)} directory guides')
