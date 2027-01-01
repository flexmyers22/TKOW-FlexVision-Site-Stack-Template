import unittest,tempfile,pathlib,hashlib,json,threading,urllib.request,urllib.error
from http.server import ThreadingHTTPServer
from server import Store,recognize,lottery,make_handler
class TestStore(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); self.s=Store(self.tmp.name,'https://www.flexvision.pro')
    def tearDown(self): self.tmp.cleanup()
    def test_persistence_and_bytes(self):
        a=self.s.ingest('test.json',b'{"hello":1}',r'C:\input\test.json'); b=self.s.ingest('test.json',b'{"hello":1}')
        self.assertNotEqual(a['uid'],b['uid']);self.assertEqual(a['sha256'],hashlib.sha256(b'{"hello":1}').hexdigest())
        self.assertEqual((pathlib.Path(self.tmp.name)/a['storage_relative']).read_bytes(),b'{"hello":1}')
        reopened=Store(self.tmp.name,'https://www.flexvision.pro');self.assertEqual(reopened.get(a['uid']),a);self.assertEqual(len(reopened.events()),2)
        self.assertIn(a['uid'],reopened.chat('find test.json'));self.assertIn('not deployed',reopened.chat('route '+a['uid']))
    def test_recognition(self):
        self.assertEqual(recognize('x.jpg',b'not jpg')['status'],'review')
        self.assertEqual(recognize('x.json',b'{"a":2}')['detected_mime'],'application/json')
        self.assertEqual(recognize('x.json',b'bad')['status'],'review')
        self.assertEqual(recognize('x.any',b'abc')['status'],'review')
        self.assertEqual(recognize('x.py',b'print(1)')['status'],'review')
        self.assertEqual(recognize('x.zip',b'PK\x03\x04')['status'],'review')
    def test_filename(self):
        a=self.s.ingest('../test.txt',b'Hello');self.assertEqual(a['original_name'],'test.txt');self.assertTrue(a['storage_relative'].startswith('objects/'))
    def test_lottery(self):
        a=lottery(75,25,10000,42);self.assertEqual(sum(a['wins']),10000);self.assertEqual(a,lottery(75,25,10000,42));self.assertLess(abs(a['observed'][0]-.75),.03);self.assertIsNone(a['file_completion'])
        with self.assertRaises(ValueError):lottery(0,25,2,42)
    def test_http(self):
        import socket
        with socket.socket() as sock:sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
        srv=ThreadingHTTPServer(('127.0.0.1',port),make_handler(self.s,'test-token',port));threading.Thread(target=srv.serve_forever,daemon=True).start()
        root=f'http://127.0.0.1:{port}'
        try:
            index=urllib.request.urlopen(root).read();self.assertIn(b'test-token',index)
            with self.assertRaises(urllib.error.HTTPError) as e:urllib.request.urlopen(urllib.request.Request(root+'/api/upload',data=b'abc',headers={'X-Filename':'x.txt'}))
            self.assertEqual(e.exception.code,403)
            rq=urllib.request.Request(root+'/api/upload',data=b'abc',headers={'X-Filename':'x.txt','X-FV-Token':'test-token'});f=json.load(urllib.request.urlopen(rq))
            self.assertIn(f['uid'].encode(),urllib.request.urlopen(root+f['local_page']).read())
            d=urllib.request.urlopen(root+'/download/'+f['uid']);self.assertEqual(d.read(),b'abc');self.assertEqual(d.headers['Content-Type'],'application/octet-stream')
            self.assertEqual(len(json.load(urllib.request.urlopen(root+'/api/export'))['files']),1)
            rq=urllib.request.Request(root+'/api/chat',data=b'{"message":"status"}',headers={'X-FV-Token':'test-token'});self.assertIn('1 stored records',json.load(urllib.request.urlopen(rq))['answer'])
        finally:srv.shutdown();srv.server_close()
if __name__=='__main__':unittest.main()
