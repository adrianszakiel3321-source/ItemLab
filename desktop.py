"""ItemLab Windows desktop host. Only serves the bundled public web directory."""
import os,sys,threading,subprocess,time,secrets,json,ctypes,webbrowser,queue
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from ctypes import wintypes as wt
from urllib.parse import urlsplit,unquote
import live
from engine import HOME,C
WEB=(HOME/'web').resolve()
session=secrets.token_hex(16)
title='ItemLab • Desktop '+session[:5]
lock=threading.Lock()
pref=HOME/'priorytet.txt'
def saved():
    try:
        n=int(pref.read_text())
        if 0<=n<18:return n
    except (OSError,ValueError):pass
    return 1
state={'pref':saved(),'report':None,'candidate':None,'title':title,'active':False,'status':'Tryb ręczny','match':0}
def toggle(active):
    live.enabled.clear()
    while not live.events.empty():
        try:live.events.get_nowait()
        except queue.Empty:break
    state.update(report=None,candidate=None,previous=[],active=active,c=None,cards=None,items=[],status='Czekam na mecz',match=state['match']+1)
    if active:live.enabled.set()

def pump():
    seen=api_time=0;game_time=-1
    while not live.stop.wait(.2):
        with lock:
            if not state['active']:continue
            now=time.monotonic()
            while not live.events.empty():
                kind,data=live.events.get_nowait()
                if kind=='api' and data:
                    hero,it,tanks,tm,en,report=data
                    if hero!=state['c'] or tm+8<game_time:
                        state.update(cards=None,candidate=None,previous=[],match=state['match']+1)
                    state.update(report=report,c=hero,items=sorted(it),en=en)
                    game_time=tm;api_time=now
                if kind=='ocr':state['status']=data
                if kind=='cards' and state['c']:
                    state.update(cards=list(data),previous=list(data),candidate=None);seen=now
                if kind=='single' and state['c'] and 4<now-seen<100 and data in state.get('previous',[]):
                    state.update(candidate=data,cards=None)
            if now-seen>12:state['cards']=None
            if now-api_time>8:
                state.update(c=None,cards=None,items=[],candidate=None,previous=[],report=None)
                if 'OCR:' not in state['status']:state['status']='Czekam na dane z gry'

def pin():
    if os.name!='nt':return
    u=live.user
    hot=u.RegisterHotKey(None,771,0x4000,0x77)
    msg=wt.MSG()
    callback=ctypes.WINFUNCTYPE(wt.BOOL,wt.HWND,wt.LPARAM)
    windows=[]
    @callback
    def collect(h,unused):
        buf=ctypes.create_unicode_buffer(512)
        u.GetWindowTextW(wt.HWND(h),buf,512)
        if buf.value.startswith(title):windows.append(h)
        return True
    prev=None;last=0
    try:
        while not live.stop.wait(.08):
            if time.monotonic()-last>1:
                last=time.monotonic();windows.clear();u.EnumWindows(collect,0)
                if len(windows)==1:
                    h=wt.HWND(windows[0]);active=state['active']
                    if prev!=(h.value,active):
                        u.SetWindowPos(h,wt.HWND(-1 if active else -2),0,0,0,0,0x13)
                        prev=(h.value,active)
            if hot and u.PeekMessageW(ctypes.byref(msg),None,0x0312,0x0312,1) and len(windows)==1:
                h=wt.HWND(windows[0]);u.ShowWindowAsync(h,9 if u.IsIconic(h) or not u.IsWindowVisible(h) else 6)
    finally:
        if hot:u.UnregisterHotKey(None,771)

class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def address(self):
        if self.headers.get('Host')!=self.server.host:return None
        path=unquote(urlsplit(self.path).path)
        base='/'+session+'/'
        return path[len(base):] if path.startswith(base) else None
    def respond(self,data,mime):
        self.send_response(200)
        self.send_header('Content-Type',mime)
        self.send_header('Content-Length',str(len(data)))
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Referrer-Policy','strict-origin-when-cross-origin')
        self.send_header('Cache-Control','no-store')
        self.end_headers();self.wfile.write(data)
    def do_GET(self):
        rel=self.address()
        if rel is None:return self.send_error(404)
        path=(WEB/(rel or 'index.html')).resolve()
        mime={'.ico':'image/x-icon','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'}.get(path.suffix)
        if WEB not in path.parents or not path.is_file() or not mime:return self.send_error(404)
        self.respond(path.read_bytes(),mime)
    def do_POST(self):
        action=self.address()
        prefs=['pref'+str(n) for n in range(18)]
        if action not in ['status','on','off']+prefs or self.headers.get('X-ItemLab')!='desktop' or self.headers.get('Origin')!='http://'+self.server.host:return self.send_error(403)
        self.server.last=time.monotonic()
        with lock:
            if action in prefs:
                state['pref']=prefs.index(action)
                try:pref.write_text(str(state['pref']))
                except OSError:pass
            elif action!='status':toggle(action=='on')
            body=json.dumps(state).encode()
        self.respond(body,'application/json')

def server():
    http=ThreadingHTTPServer(('127.0.0.1',0),Handler)
    http.host='127.0.0.1:'+str(http.server_port)
    http.last=time.monotonic();http.timeout=.5
    return http
def open_app(url):
    for folder,app in [('ProgramFiles(x86)','Microsoft/Edge/Application/msedge.exe'),('ProgramFiles','Microsoft/Edge/Application/msedge.exe'),('ProgramFiles','Google/Chrome/Application/chrome.exe'),('LOCALAPPDATA','Google/Chrome/Application/chrome.exe')]:
        path=Path(os.environ.get(folder,''))/app
        if path.is_file():
            subprocess.Popen([str(path),'--app='+url,'--window-size=1360,890','--no-first-run'])
            return
    webbrowser.open(url)

def panel():
    found=[]
    @ctypes.WINFUNCTYPE(wt.BOOL,wt.HWND,wt.LPARAM)
    def collect(h,_):
        buf=ctypes.create_unicode_buffer(512)
        live.user.GetWindowTextW(wt.HWND(h),buf,512)
        if buf.value.startswith(title):found.append(h)
        return True
    live.user.EnumWindows(collect,0)
    return wt.HWND(found[0]) if len(found)==1 else None

def main():
    if os.name=='nt':
        import tray
        if tray.existing():return
    http=server()
    url='http://'+http.host+'/'+session+'/'
    for target in [live.scan,live.listen,pump,pin]:threading.Thread(target=target,daemon=True).start()
    worker=None
    last_open=0
    def show():
        nonlocal last_open
        h=panel() if os.name=='nt' else None
        if h:
            if live.user.IsIconic(h) or not live.user.IsWindowVisible(h):live.user.ShowWindowAsync(h,9)
            live.user.SetForegroundWindow(h)
        elif time.monotonic()-last_open>3:
            last_open=time.monotonic();open_app(url)
    def hide():
        h=panel()
        if h:live.user.ShowWindowAsync(h,0)
    try:
        if os.name=='nt':worker=tray.start(WEB/'itemlab.ico',show,hide,live.stop)
        show()
        while not live.stop.is_set() and ((worker and worker.is_alive()) or time.monotonic()-http.last<95):
            http.handle_request()
            if state['active'] and time.monotonic()-http.last>90:
                with lock:toggle(False)
    finally:
        live.enabled.clear();live.stop.set();http.server_close()
        if worker:
            h=panel()
            if h:live.user.PostMessageW(h,16,0,0)
            worker.join(1)
if __name__=='__main__':
    try:main()
    except Exception as e:
        if os.name=='nt':ctypes.windll.user32.MessageBoxW(None,'Uruchom widok offline. '+str(e),'ItemLab',16)
        else:raise
