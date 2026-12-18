"""ItemLab Windows notification-area controller, standard library only."""
import ctypes as c
from ctypes import wintypes as w
import time,threading
U=c.windll.user32
S=c.windll.shell32
K=c.windll.kernel32
P=c.c_void_p
L=c.c_ssize_t
W=c.c_size_t
D=w.DWORD
T=c.c_wchar_p
CB=c.WINFUNCTYPE(L,P,w.UINT,W,L)
def fn(lib,name,res,*args):
    f=getattr(lib,name)
    f.restype=res;f.argtypes=args
    return f
class WC(c.Structure):
    _fields_=[('style',w.UINT),('proc',CB),('extra',c.c_int),('winextra',c.c_int),('instance',P),('icon',P),('cursor',P),('brush',P),('menu',T),('name',T)]
class NI(c.Structure):
    _fields_=[('size',D),('hwnd',P),('uid',D),('flags',D),('callback',D),('icon',P),('tip',c.c_wchar*128),('state',D),('mask',D),('info',c.c_wchar*256),('version',D),('title',c.c_wchar*64),('infoflags',D),('guid',c.c_byte*16),('balloon',P)]
CLASS='ItemLab.Desktop.031.Tray'
SHOW=0x8002
TRAY=0x8001
find=fn(U,'FindWindowW',P,T,T)
notify=fn(S,'Shell_NotifyIconW',w.BOOL,D,c.POINTER(NI))
post=fn(U,'PostMessageW',w.BOOL,P,w.UINT,W,L)
def existing():
    h=find(CLASS,None)
    if h:post(h,SHOW,0,0)
    return bool(h)
def run(iconfile,show,hide,quit_event,ready,success):
    inst=fn(K,'GetModuleHandleW',P,T)(None)
    ico=fn(U,'LoadImageW',P,P,T,w.UINT,c.c_int,c.c_int,w.UINT)(None,str(iconfile),1,32,32,0x10)
    if not ico:ready.set();return
    n=NI();n.size=c.sizeof(n);n.uid=1;n.flags=7;n.callback=TRAY;n.icon=ico;n.tip='ItemLab • Kliknij, aby otworzyć'
    restart=U.RegisterWindowMessageW('TaskbarCreated')
    default=fn(U,'DefWindowProcW',L,P,w.UINT,W,L)
    def menu(h):
        m=fn(U,'CreatePopupMenu',P)()
        if not m:return
        try:
            append=fn(U,'AppendMenuW',w.BOOL,P,w.UINT,W,T)
            append(m,0,1,'Otwórz ItemLab')
            append(m,0,2,'Ukryj okno')
            append(m,0x800,0,None)
            append(m,0,3,'Zakończ ItemLab')
            pt=w.POINT();U.GetCursorPos(c.byref(pt))
            U.SetForegroundWindow(P(h))
            action=fn(U,'TrackPopupMenu',w.UINT,P,w.UINT,c.c_int,c.c_int,c.c_int,P,P)(m,0x102,pt.x,pt.y,0,h,None)
            post(h,0,0,0)
            if action==1:show()
            elif action==2:hide()
            elif action==3:quit_event.set()
        finally:U.DestroyMenu(P(m))
    @CB
    def proc(h,msg,wp,lp):
        if msg==SHOW:show();return 0
        if msg==TRAY:
            if lp==0x202:show()
            elif lp==0x205:menu(h)
            return 0
        if restart and msg==restart:notify(0,c.byref(n));return 0
        if msg==16:quit_event.set();return 0
        return default(h,msg,wp,lp)
    wc=WC();wc.instance=inst;wc.proc=proc;wc.name=CLASS
    if not U.RegisterClassW(c.byref(wc)):ready.set();return
    window=fn(U,'CreateWindowExW',P,D,T,T,D,c.c_int,c.c_int,c.c_int,c.c_int,P,P,P,P)(0,CLASS,'ItemLab tray',0,0,0,0,0,None,None,inst,None)
    n.hwnd=window
    try:
        if not window or not notify(0,c.byref(n)):return
        success.set();ready.set()
        msg=w.MSG()
        while not quit_event.wait(.04):
            while U.PeekMessageW(c.byref(msg),None,0,0,1):
                U.TranslateMessage(c.byref(msg));U.DispatchMessageW(c.byref(msg))
    finally:
        ready.set()
        if window:
            notify(2,c.byref(n));U.DestroyWindow(P(window))
        U.DestroyIcon(P(ico))
def start(iconfile,show,hide,quit_event):
    ready=threading.Event();success=threading.Event()
    worker=threading.Thread(target=run,args=(iconfile,show,hide,quit_event,ready,success),daemon=True)
    worker.start();ready.wait(3)
    return worker if success.is_set() else None
