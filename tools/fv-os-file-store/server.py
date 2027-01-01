"""Flex-Vision local-only file store. Python 3.10+, no third-party packages."""
import argparse, hashlib, json, mimetypes, os, pathlib, re, secrets, sqlite3, uuid, datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit, unquote, parse_qs, quote
from html import escape
BASE=pathlib.Path(__file__).resolve().parent
MAX_BYTES=64*1024*1024
TYPES={'.fv':('custom calculation','review'),'.jdm':('metadata sidecar','metadata'),'.page':('page descriptor','metadata'),'.json':('structured records','metadata'),'.csv':('table','metadata'),'.txt':('plain text','document'),'.md':('Markdown','document'),'.html':('webpage','document'),'.css':('stylesheet','document'),'.pdf':('PDF report','document'),'.jpg':('JPEG','media'),'.jpeg':('JPEG','media'),'.png':('PNG','media'),'.webp':('WebP','media'),'.gif':('GIF','media'),'.mp4':('video','media'),'.stl':('mesh','geometry'),'.glb':('glTF binary','geometry'),'.zip':('archive','archive'),'.py':('Python source','review'),'.m':('source; dialect unknown','review')}
def now(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def recognize(name,data):
    ext=pathlib.Path(name).suffix.lower(); label,pool=TYPES.get(ext,('unknown','review'))
    signatures=[(b'\xff\xd8\xff','image/jpeg'),(b'\x89PNG\r\n\x1a\n','image/png'),(b'GIF87a','image/gif'),(b'GIF89a','image/gif'),(b'%PDF-','application/pdf'),(b'PK\x03\x04','application/zip'),(b'PK\x05\x06','application/zip'),(b'glTF','model/gltf-binary')]
    detected=next((m for s,m in signatures if data.startswith(s)),None)
    if data[:4]==b'RIFF' and data[8:12]==b'WEBP': detected='image/webp'
    if data[4:8]==b'ftyp': detected='video/mp4'
    expected={'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.gif':'image/gif','.webp':'image/webp','.pdf':'application/pdf','.zip':'application/zip','.glb':'model/gltf-binary','.mp4':'video/mp4'}.get(ext)
    reason='Extension classification only; content not fully validated.'
    flag='cataloged'
    if expected:
        if detected!=expected: flag='review';reason='Expected signature did not match.'
        else: reason='Header matches expected category; not a full decoder or safety check.'
    elif detected:
        flag='review';reason='Recognized binary signature does not match declared extension.'
    elif ext in ('.json','.jdm','.page'):
        try: json.loads(data.decode('utf-8'));detected='application/json';reason='JSON syntax valid; schema/authorization not verified.'
        except (UnicodeError,ValueError): flag='review';reason='Not valid UTF-8 JSON.'
    elif ext in ('.txt','.md','.csv','.html','.css','.py','.m','.fv'):
        try: data.decode('utf-8');detected='text/plain'
        except UnicodeError: flag='review';reason='Not valid UTF-8 text.'
    if pool=='review' or ext in ('.html','.py','.m','.fv','.zip','.stl','.glb','.pdf','.mp4'): flag='review';reason+=' No automatic execution, extraction or rendering.'
    return {'extension':ext,'classification':label,'worker_pool':pool,'declared_mime':mimetypes.guess_type(name)[0] or 'application/octet-stream','detected_mime':detected,'status':flag,'recognition_note':reason}
def clean_name(name):
    name=name.replace('\\','/').split('/')[-1]
    if not name or len(name)>180 or any(ord(c)<32 for c in name): raise ValueError('Invalid filename')
    return name
class Store:
    def __init__(self,root,domain):
        self.root=pathlib.Path(root).expanduser().resolve();self.root.mkdir(parents=True,exist_ok=True)
        self.objects=self.root/'objects';self.objects.mkdir(exist_ok=True)
        self.db=self.root/'registry.sqlite3';self.domain=domain.rstrip('/')
        with self.connect() as c:
            c.executescript('CREATE TABLE IF NOT EXISTS files(uid TEXT PRIMARY KEY, metadata TEXT NOT NULL); CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY AUTOINCREMENT, ts TEXT, uid TEXT, type TEXT, details TEXT);')
    def connect(self):return sqlite3.connect(self.db,timeout=15)
    def ingest(self,name,data,source=''):
        if len(data)>MAX_BYTES: raise ValueError('File too large')
        if len(source)>1024: raise ValueError('Source path too long')
        name=clean_name(name); uid=str(uuid.uuid4()); digest=hashlib.sha256(data).hexdigest()
        info=recognize(name,data); rel='objects/'+uid+'.blob'; target=self.root/rel
        temp=target.with_suffix('.tmp'); temp.write_bytes(data); os.replace(temp,target)
        meta={'uid':uid,'image':name if info['worker_pool']=='media' else None,'original_name':name,'source_path_claimed':source or None,'storage_relative':rel,'size_bytes':len(data),'sha256':digest,'registered_at':now(),'local_page':'/page/'+uid,'domain_page_url':self.domain+'/page/'+uid,'domain_route_status':'proposed_not_deployed','ticket_weight':None,'execution_authorized':False,**info}
        try:
            with self.connect() as c:
                c.execute('INSERT INTO files VALUES(?,?)',(uid,json.dumps(meta)));c.execute('INSERT INTO events(ts,uid,type,details) VALUES(?,?,?,?)',(now(),uid,'file_cataloged',json.dumps({'status':meta['status'],'sha256':digest})))
        except Exception:
            target.unlink(missing_ok=True);raise
        return meta
    def list(self):
        with self.connect() as c:return [json.loads(r[0]) for r in c.execute('SELECT metadata FROM files ORDER BY rowid DESC')]
    def get(self,uid):
        with self.connect() as c:r=c.execute('SELECT metadata FROM files WHERE uid=?',(uid,)).fetchone()
        return json.loads(r[0]) if r else None
    def events(self):
        with self.connect() as c:return [dict(zip(('event_id','timestamp_utc','uid','event_type','details'),(r[0],r[1],r[2],r[3],json.loads(r[4])))) for r in c.execute('SELECT id,ts,uid,type,details FROM events ORDER BY id')]
    def chat(self,q):
        q=q.strip();low=q.lower();files=self.list()
        if low in ('help','commands','what can you do'):
            return 'Try: status, list, types, show <UID>, find <filename>, route <UID>. I inspect catalog metadata only; no file execution, model API or device control.'
        if low=='status':
            return f'{len(files)} stored records; {sum(f["status"]=="review" for f in files)} review holds. Ticket simulation is separate; no live scheduler is enabled.'
        if low=='types':return ', '.join(sorted(TYPES))+'; all others are cataloged for review.'
        if low=='list':return '\n'.join(f'{f["original_name"]} | {f["uid"]} | {f["status"]}' for f in files[:30]) or 'No files stored.'
        if low.startswith(('show ','route ')):
            uid=q.split(maxsplit=1)[1].strip();f=self.get(uid)
            if not f:return 'UID not found.'
            return (f'Local page: {f["local_page"]}\nProposed domain URL: {f["domain_page_url"]} (not deployed)' if low.startswith('route ') else f'{f["original_name"]}\n{f["classification"]} | {f["size_bytes"]} bytes | {f["status"]}\nSHA-256: {f["sha256"]}\n{f["recognition_note"]}')
        if low.startswith('find '):
            t=q[5:].strip().lower();return '\n'.join(f'{f["original_name"]} | {f["uid"]}' for f in files if t in f['original_name'].lower()) or 'No matching filenames.'
        return 'I am a local metadata chatbot. Type help for supported commands.'
def lottery(a,b,n,seed):
    import random
    if not (1<=a<=10000 and 1<=b<=10000 and 1<=n<=100000):raise ValueError('Invalid simulation bounds')
    rng=random.Random(seed);wa=sum(rng.randrange(a+b)<a for _ in range(n))
    return {'mode':'synthetic_lottery','weights':[a,b],'draws':n,'wins':[wa,n-wa],'target':[a/(a+b),b/(a+b)],'observed':[wa/n,(n-wa)/n],'seed':seed,'file_completion':None}
def make_handler(store,token,port):
    class Handler(BaseHTTPRequestHandler):
        def reply(self,status,body,ctype='application/json; charset=utf-8',extra=None):
            if not isinstance(body,bytes):body=json.dumps(body).encode()
            self.send_response(status);self.send_header('Content-Type',ctype);self.send_header('Content-Length',str(len(body)));self.send_header('X-Content-Type-Options','nosniff');self.send_header('Cache-Control','no-store');self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
            for k,v in (extra or {}).items():self.send_header(k,v)
            self.end_headers();self.wfile.write(body)
        def allowed(self):
            return self.headers.get('Host') in (f'127.0.0.1:{port}',f'localhost:{port}')
        def do_GET(self):
            if not self.allowed():return self.reply(403,{'error':'Local host only'})
            p=urlsplit(self.path).path
            if p in ('/','/index.html','/style.css','/app.js'):
                name={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js'}[p];data=(BASE/'web'/name).read_bytes()
                if name=='index.html':data=data.replace(b'__TOKEN__',token.encode())
                return self.reply(200,data,{'index.html':'text/html; charset=utf-8','style.css':'text/css; charset=utf-8','app.js':'text/javascript; charset=utf-8'}[name])
            if p=='/api/files':return self.reply(200,store.list())
            if p=='/api/export':return self.reply(200,{'schema_version':'1.0','files':store.list(),'events':store.events()},extra={'Content-Disposition':'attachment; filename="fv-registry.json"'})
            if p.startswith(('/page/','/download/')):
                uid=p.split('/')[-1];f=store.get(uid)
                if not f:return self.reply(404,{'error':'UID not found'})
                if p.startswith('/download/'):
                    if f['status']=='review':return self.reply(403,{'error':'Review hold: download through browser disabled; original retained locally.'})
                    return self.reply(200,(store.root/f['storage_relative']).read_bytes(),'application/octet-stream',{'Content-Disposition':'attachment; filename*=UTF-8\'\''+quote(f['original_name'],safe='')})
                fields=['uid','original_name','classification','detected_mime','size_bytes','status','sha256','recognition_note','domain_page_url','domain_route_status']
                rows=''.join('<dt>'+escape(k.replace('_',' '))+'</dt><dd>'+escape(str(f[k]))+'</dd>' for k in fields)
                page=f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>FV · File identity</title><link rel="stylesheet" href="/style.css"><main class="detail"><a href="/">← Workspace</a><h1>File identity</h1><dl>{rows}</dl><p>Domain URL is an allocation only. This page serves locally.</p>'+ (f'<a class="button" href="/download/{uid}">Download original</a>' if f['status']!='review' else '<p>Review hold · original not rendered.</p>')+'</main></html>'
                return self.reply(200,page.encode(),'text/html; charset=utf-8')
            return self.reply(404,{'error':'Not found'})
        def do_POST(self):
            if not self.allowed() or self.headers.get('X-FV-Token')!=token or self.headers.get('Origin') not in (None,f'http://127.0.0.1:{port}',f'http://localhost:{port}'):return self.reply(403,{'error':'Local authorization required'})
            try:
                length=int(self.headers.get('Content-Length','-1'))
                if length<0 or length>MAX_BYTES:raise ValueError('Invalid or excessive content length')
                data=self.rfile.read(length)
                if len(data)!=length:raise ValueError('Incomplete input')
                p=urlsplit(self.path).path
                if p=='/api/upload':
                    name=unquote(self.headers.get('X-Filename',''));source=unquote(self.headers.get('X-Source-Path',''));return self.reply(201,store.ingest(name,data,source))
                args=json.loads(data)
                if p=='/api/chat':return self.reply(200,{'answer':store.chat(str(args['message'])[:2000])})
                if p=='/api/lottery':return self.reply(200,lottery(int(args['a']),int(args['b']),int(args['draws']),int(args['seed'])))
                return self.reply(404,{'error':'Not found'})
            except (ValueError,KeyError,TypeError,UnicodeError) as e:return self.reply(400,{'error':str(e)})
            except Exception:return self.reply(500,{'error':'Storage operation failed; inspect local server.'})
    return Handler
def main():
    parser=argparse.ArgumentParser();parser.add_argument('--store',default=str(pathlib.Path.home()/'FlexVision'/'Store'));parser.add_argument('--domain',default='https://www.flexvision.pro');parser.add_argument('--port',type=int,default=8765);a=parser.parse_args()
    domain=urlsplit(a.domain)
    if domain.scheme!='https' or not domain.hostname or domain.username or domain.password or domain.query or domain.fragment or domain.path not in ('','/'):parser.error('Domain must be an HTTPS origin, not a path or credential URL')
    s=Store(a.store,a.domain);token=secrets.token_urlsafe(32)
    print(f'FV Store: http://127.0.0.1:{a.port}\nPrivate storage: {s.root}\nCtrl+C to stop.',flush=True)
    ThreadingHTTPServer(('127.0.0.1',a.port),make_handler(s,token,a.port)).serve_forever()
if __name__=='__main__':main()
