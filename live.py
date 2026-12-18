import os,ssl,http.client,json,ctypes,time,queue,threading
from ctypes import wintypes as wt
from engine import context,read_offer,key,heroes,names

events=queue.Queue()
enabled=threading.Event()
stop=threading.Event()
if os.name=='nt':
    user=ctypes.windll.user32
    user.GetForegroundWindow.restype=wt.HWND
    try:user.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))
    except Exception:user.SetProcessDPIAware()

def game_rect():
    # Capture only while the foreground window is the game, never the launcher.
    hwnd=user.GetForegroundWindow()
    if not hwnd:return
    pid=wt.DWORD()
    user.GetWindowThreadProcessId(wt.HWND(hwnd),ctypes.byref(pid))
    kernel=ctypes.windll.kernel32
    kernel.OpenProcess.restype=wt.HANDLE
    proc=kernel.OpenProcess(0x1000,False,pid.value)
    if not proc:return
    try:
        size=wt.DWORD(1024);buf=ctypes.create_unicode_buffer(1024)
        if not kernel.QueryFullProcessImageNameW(wt.HANDLE(proc),0,buf,ctypes.byref(size)):return
        if os.path.basename(buf.value).lower()!='league of legends.exe':return
    finally:kernel.CloseHandle(wt.HANDLE(proc))
    r=wt.RECT();p=wt.POINT()
    if not user.GetClientRect(wt.HWND(hwnd),ctypes.byref(r)) or not user.ClientToScreen(wt.HWND(hwnd),ctypes.byref(p)):return
    if r.right<640 or r.bottom<400:return
    return (p.x+int(.10*r.right),p.y+int(.17*r.bottom),p.x+int(.90*r.right),p.y+int(.76*r.bottom))

def snapshot(d):
    fields=context(d)
    if not fields:return
    c,items,tanks,tm=fields
    a=d['activePlayer'];stats=a.get('championStats',{})
    def number(x):
        return round(x) if type(x) in (float,int) and abs(x)<10000000 else None
    def player(x):
        sc=x.get('scores',{})
        return dict(c=heroes.get(key(x.get('rawChampionName','').split('_')[-1])) or heroes.get(key(x.get('championName',''))),
                    lv=number(x.get('level')),kda=[number(sc.get(z)) for z in ('kills','deaths','assists')],
                    ids=[q['itemID'] for q in x.get('items',[]) if type(q.get('itemID')) is int][:7])
    for field in ('riotId','summonerName','riotIdGameName'):
        same=[x for x in d['allPlayers'] if a.get(field) and a[field]==x.get(field)]
        if len(same)==1:break
    else:return
    me=same[0]
    foes=[player(x) for x in d['allPlayers'] if x['team']!=me['team']][:5]
    en=([x['c'] for x in foes]+[None]*5)[:5]
    report=dict(me=player(me),ap=number(stats.get('abilityPower')),ad=number(stats.get('attackDamage')),
                gold=number(a.get('currentGold')),foes=foes)
    return c,items,tanks,tm,en,report

def single_label(lines):
    ids={names[key(t)] for _,t,q in lines or [] if q>=.85 and key(t) in names}
    return next(iter(ids)) if len(ids)==1 else None

def api():
    # The game serves a local self-signed certificate. This connection only,
    # fixed loopback address, no redirects, no secrets and no writes.
    conn=http.client.HTTPSConnection('127.0.0.1',2999,timeout=1,context=ssl._create_unverified_context())
    try:
        conn.request('GET','/liveclientdata/allgamedata')
        response=conn.getresponse()
        if response.status==200:
            d=json.loads(response.read(1500000))
            return snapshot(d)
    finally:conn.close()

def listen():
    while not stop.is_set():
        if not enabled.wait(.5):continue
        try:d=api()
        except Exception:d=None
        if enabled.is_set():events.put(('api',d))
        stop.wait(3)

def recognize(reader,pic):
    import numpy as np
    pic=pic.convert('RGB')
    if pic.width>1450:pic=pic.resize((1450,int(pic.height*1450/pic.width)))
    lines,_=reader(np.asarray(pic)[:,:,::-1].copy(),use_cls=False)
    return read_offer(lines,pic.width,pic.height),single_label(lines)

def scan():
    reader=None;last=None;single=None
    while not stop.is_set():
        if not enabled.wait(.5):last=single=None;continue
        try:
            if reader is None:
                events.put(('ocr','Wczytuję OCR…'))
                from PIL import ImageGrab
                from rapidocr_onnxruntime import RapidOCR
                reader=RapidOCR(intra_op_num_threads=2,inter_op_num_threads=1)
            rect=game_rect()
            if rect and enabled.is_set():
                pic=ImageGrab.grab(bbox=rect,all_screens=True)
                if enabled.is_set() and rect==game_rect():
                    found,label=recognize(reader,pic)
                    del pic
                    if found and found==last and enabled.is_set():events.put(('cards',found))
                    events.put(('ocr','3 karty · sprawdź nazwy' if found and found==last else 'Sprawdzam karty…' if found else 'Szukam 3 nazw…'))
                    if not found and label is not None and label==single and enabled.is_set():
                        events.put(('single',label))
                    single=label
                    last=found
            else:
                last=single=None
                events.put(('ocr','Czekam na okno gry'))
        except Exception as exc:
            last=None
            events.put(('ocr','OCR: '+type(exc).__name__+' · tryb ręczny'))
            if not reader:stop.wait(5)
        stop.wait(1.35)
