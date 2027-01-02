"""Create a static website archive only. No upload or publishing operations."""
import hashlib,json,sys,zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1] if len(sys.argv)>1 else 'V-CSDN-9.3.1-web.zip').resolve()
prefix='http://127.0.0.1:8787/'
files=[root/p for p in ('index.html','llms.txt','.nojekyll','LICENSES.txt','LICENSE','SOURCES.md','docs/credits.md')]
for folder in ('ai','assets','web'):
 files.extend(sorted(p for p in (root/folder).rglob('*') if p.is_file()))
def content(f):
    rel=f.relative_to(root).as_posix()
    if f.is_symlink() or not f.resolve().is_relative_to(root) or f.name.startswith('.env') or f.suffix in ('.cmd','.sqlite','.env','.key','.pem','.log','.ps1','.exe','.db'):
        raise ValueError('Unexpected file '+rel)
    if len(f.relative_to(root).parts)==2 and rel.startswith('assets/'):
        raise ValueError('Review any new top-level assets before packaging: '+rel)
    raw=f.read_bytes()
    if rel=='llms.txt' or rel.startswith('ai/'):
        text=raw.decode()
        base='../'*rel.count('/') or './'
        text=text.replace(prefix,base)
        if rel=='llms.txt':
            text=text.split('## 登录后的资料')[0]+'## 公开范围\n\n这是静态课程站。账号、企业资料与 MCP 需要单独的服务端。\n'
        if rel=='ai/index.json':json.loads(text)
        raw=text.encode()
    return rel,raw
with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
    for f in files:
        rel,data=content(f)
        z.writestr(rel,data)
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None
    assert 'index.html' in z.namelist()
    assert all(not x.startswith(('source/','cloud/','runtime/','local/','cli/','examples/','tests/','ops/')) for x in z.namelist())
digest=hashlib.sha256(out.read_bytes()).hexdigest()
Path(str(out)+'.sha256').write_text(digest+'  '+out.name+'\n','utf8')
print(len(files),out.stat().st_size,digest)