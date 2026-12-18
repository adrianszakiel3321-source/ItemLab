import json,unicodedata,re
from pathlib import Path
from difflib import SequenceMatcher
from functools import lru_cache

HOME=Path(__file__).resolve().parent
A,PAIRS,ITEMS=json.loads((HOME/'web'/'chaos.json').read_text(encoding='utf8'))
data=json.loads((HOME/'profiles.json').read_text(encoding='utf8'))
C=data['db']
def key(s):
    return re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',s.lower().replace('ł','l')))
names={key(t):i for i,a in enumerate(A) for t in a[:2]}
heroes={key(t):c for c,row in C.items() for t in [c,row[0]]}
@lru_cache(maxsize=500)
def match(text):
    t=key(text)
    if t in names:return names[t],1.
    if len(t)<5:return None,0
    scores={}
    for n,i in names.items():
        if abs(len(t)-len(n))>len(t)*.24:continue
        scores[i]=max(scores.get(i,0),SequenceMatcher(None,t,n).ratio())
    top=sorted(scores,key=scores.get,reverse=True)
    if top and scores[top[0]]>=.82 and (len(top)==1 or scores[top[0]]-scores[top[1]]>.045):
        return top[0],scores[top[0]]
    return None,0

def read_offer(lines,width,height):
    # Only three aligned, distinct names qualify as a new offer.
    hits=[]
    for rect,text,conf in lines or []:
        if conf<.54: continue
        i,q=match(text)
        if i is None:continue
        x=sum(p[0] for p in rect)/4/width
        y=sum(p[1] for p in rect)/4/height
        hits.append((x,y,i,q*float(conf)))
    best=0; result=None
    for _,y,_,_ in hits:
        band=[h for h in hits if abs(h[1]-y)<.095]
        cards=[max((h for h in band if lo<h[0]<=hi),key=lambda h:h[3],default=None)
               for lo,hi in [(0,.38),(.38,.62),(.62,1)]]
        if all(cards) and len({h[2] for h in cards})==3 and sum(h[3] for h in cards)>best:
            best=sum(h[3] for h in cards);result=tuple(h[2] for h in cards)
    return result

def context(d):
    p=d['activePlayer']
    for field in ('riotId','summonerName','riotIdGameName'):
        same=[x for x in d['allPlayers'] if p.get(field) and p[field]==x.get(field)]
        if len(same)==1:break
    else:return None
    me=same[0]
    c=heroes.get(key(me.get('rawChampionName','').split('_')[-1])) or heroes.get(key(me['championName']))
    if not c:return None
    items={int(x['itemID']) for x in me.get('items',[])}
    tanks=sum(C.get(heroes.get(key(x.get('championName',''))),['',''])[1] in ('tank','guard') for x in d['allPlayers'] if x['team']!=me['team'])
    return c,items,tanks,d.get('gameData',{}).get('gameTime',0)

# Relative weights for burst, sustained fights, and durable targets.
families={}
def family(ids,*weights):
    for i in ids:families[i]=weights
family([0,2,28,29,30,39,42,63,82,100,116,118,147,148,153,158,177,186,214],25,9,5)
family([3,5,8,11,17,19,22,24,34,41,48,52,65,68,79,83,94,95,102,103,108,124,126,132,135,141,156,182],0,24,13)
family([14,47,51,61,86,110,120,125,133,146,163],6,22,16)
family([37,54,66,80],8,12,30)
family([6,13,15,18,26,35,40,46,59,69,73,74,81,88,96,99,122,144,149,181,200],12,14,10)
family([9,33,57,60,67,87,121,127,131,159],17,4,0)
family([44,72,75,112,154,166],-3,9,4)
utility={23,27,36,49,50,53,55,62,70,76,77,84,85,91,92,97,98,101,106,109,111,123,128,134,136,138,142,155,164,167,168,170,174,183,190,191,195,205,209,211,212,213,218,219,224,226,228,230}
def rate(c,i,items=(),taken=(),mode=1):
    hero,g,base,(pair,gear,why)=C[c]
    fit=base[i]; reasons=[]
    atk=g in ('adc','hit','wind','fighter','ez','nash')
    burn=g=='burn' or 6653 in items
    crit=any(x in items for x in (3031,3032,3046,3085,6676,3094,6675,6673)) or 122 in taken
    onhit=any(x in items for x in (3153,3124,3115,3091,6672))
    def bonus(n,t):
        nonlocal fit
        fit+=n
        reasons.append(t)
    if i in pair and gear in items:bonus(9,'Synergia · '+ITEMS[str(gear)][0]+'.')
    if i in pair and any(x in taken for x in pair if x!=i):bonus(10,'Uzupełnia wybraną parę ulepszeń.')
    for ids,t in PAIRS.get(c,[]):
        if i in ids and len(ids)>1 and all(x==i or x in taken for x in ids):
            bonus(-30 if t=='trap' else 9,'Słaba kombinacja.' if t=='trap' else 'Synergia z posiadanymi ulepszeniami.')
            break
    if i==51:
        if burn:bonus(6,'Masz źródło obrażeń w czasie.')
        if crit or 0 in taken:bonus(10,'Korzysta z zestawu pod krytyki.')
    if i==61 and burn:bonus(8,'Podpalenia pomagają szybciej odzyskać czary.')
    if i==66 and g in ('burn','mage','nash','ez'):bonus(11,'Zyskuje przy częstych trafieniach z dystansu.')
    if i in (14,110,120,24) and onhit:bonus(12,'Masz efekty przy trafieniu.')
    if i in (0,79,120,29,42) and crit:bonus(9,'Masz już szansę na krytyk.')
    if i==54 and mode==2:bonus(8,'Najwięcej zyskasz przeciw wysokim odpornościom.')
    if i in (163,141,41,182,124) and atk:bonus(7,'Liczy się liczba ataków w walce.')
    if i in (9,33,57,60,67,82,87,121,127) and 25 in taken:return 0,'C','Twoje ulepszenie blokuje R.'
    if i==78:return 0,'C',A[i][5]
    gearlist=data['augItems'].get(str(i),[])
    if i==133:gearlist=[3078,3100,6662]
    if i==113:gearlist=[3068,6664]
    if gearlist and not set(gearlist).intersection(items):bonus(-22,'Potrzeba pasującego przedmiotu.')
    tier='S+' if fit>=90 else 'S' if fit>=78 else 'A' if fit>=65 else 'B' if fit>=40 else 'C'
    weight=families.get(i,(-26,-23,-24) if i in utility else (-9,-9,-9))[mode]
    if i in utility:reasons.append('Głównie ochrona lub użyteczność.')
    if i not in families and i not in utility:reasons.append('Ocena ogólna, efekt sytuacyjny.')
    if i in (14,24,41,79,110,120,141,163,182) and not atk and not onhit:weight-=14
    if i==80 and mode==0:weight-=9
    score=round(max(1,min(99,fit*.56+weight+8)))
    return score,tier,' '.join(reasons[:2])
