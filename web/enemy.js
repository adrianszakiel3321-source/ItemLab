const inList=(c,str)=>str.split(' ').includes(c)
const dmgType=c=>inList(c,'Kaisa KogMaw Kayle Varus Jax Volibear Shyvana Udyr Akshan Corki Yone Warwick Irelia Smolder Shen TahmKench Skarner Belveth Vayne KogMaw')?'mix':inList(c,'Poppy Sion KSante Pyke RekSai Senna DrMundo Gnar Trundle Rengar')?'ad':inList(group(c),'adc hit wind fighter assassin ez')?'ad':'ap'
function front(c){return inList(group(c),'tank guard')||inList(c,'Sett Garen Darius Illaoi Volibear Mordekaiser Kled Nasus Yorick Urgot Swain') }
function threats(){
 const op=s.en.filter(Boolean),by=str=>op.filter(k=>inList(k,str)),ad=op.filter(k=>dmgType(k)==='ad'),ap=op.filter(k=>dmgType(k)==='ap'),mix=op.filter(k=>dmgType(k)==='mix')
 const heal=by('Soraka Yuumi DrMundo Aatrox Vladimir Warwick Briar Nami Sona Milio Swain Illaoi Sylas Zac Fiora Olaf Trundle Kayn Maokai Fiddlesticks Nunu Gwen Irelia Vladimir Samira Zaahen XinZhao Nasus Taric Viego')
 const cc=by('Ahri Amumu Anivia Annie Ashe Bard Brand Braum Caitlyn Cassiopeia Elise Evelynn Fiddlesticks Galio Jhin Jax Kennen Leona Lissandra Lux Maokai Morgana Nautilus Neeko Pantheon Rammus Renekton Sejuani Shen Sion Skarner Sona Swain Syndra Taric TwistedFate Varus Veigar Vex Xerath Zyra Zoe')
 const dive=by('Zed Talon Rengar Khazix Qiyana Pyke Nocturne Naafiri Vi Shaco Kayn Viego Yone MasterYi'),burst=by('Fizz Diana Akali Ekko Katarina Leblanc Evelynn Veigar Syndra Annie Kassadin Elise Lux Locke'),shields=by('Janna Lulu Karma Ivern Milio Shen Sett Sona Seraphine TahmKench Mordekaiser Viktor Yuumi'),crit=by('Jhin Jinx Ashe Caitlyn Draven Xayah Tristana Yasuo Yone Tryndamere Aphelios Sivir Yunara Samira Zeri Twitch MissFortune')
 const tanks=op.filter(front)
 return {op,ad,ap,mix,heal,cc,dive,burst,shields,crit,tanks}
}
const names=a=>a.map(name).join(', ')
function target(){
 let a=threats()
 if(s.f.includes(1))return a.tanks[0]||a.op[0]
 if(group(s.c)==='assassin')return a.op.find(k=>!front(k)&&group(k)==='adc')||a.op.find(k=>!front(k))||a.op[0]
 return a.tanks.find(k=>group(k)==='tank')||a.tanks[0]||a.op[0]
}
function pressure(a){
 const weight=k=>({guard:.25,heal:.25,tank:.55,adc:1.35,hit:1.35,assassin:1.2}[group(k)]||1)
 let main=s.en.includes(s.danger)?s.danger:null
 let lane=k=>dmgType(k)!=='mix'?dmgType(k):inList(k,'Kaisa KogMaw Kayle Shyvana Udyr Shen TahmKench')?'ap':'ad'
 let sum=t=>a.op.reduce((v,k)=>v+weight(k)*(dmgType(k)===t?1:dmgType(k)==='mix'?.5:0),0)
 let ad=sum('ad'),ap=sum('ap')
 let kind=main?lane(main):ad>ap*1.6?'ad':ap>ad*1.6?'ap':'mix'
 return {main,kind,heavy:Math.max(ad,ap)>2.7&&kind!=='mix'}
}
function estimate(){
 if(!s.quick){s.f=[];s.quick=true}
 if(!s.en.includes(s.danger))s.danger=''
 let t=target(),a=threats(),g=group(t||'')
 let high=s.f.includes(1)||g==='tank'||(front(t||'')&&a.tanks.length>1)
 s.armored=high;delete s.armor;delete s.mr;delete s.manual;delete s.focus
}
function dangerPick(k){s.f=[];s.danger=s.danger===k?'':k;render()}
function report(){
 let a=threats(),{main,kind}=pressure(a)
 let action=kind==='ad'?'Przeciw obrażeniom fizycznym przyda się pancerz.':kind==='ap'?'Przeciw zaklęciom z obrażeniami magicznymi przyda się odporność na magię.':'Wrogowie zadają różne rodzaje obrażeń. Zachowaj mobilność i unikaj pierwszej serii.'
 if(main){
 if(a.heal.includes(main))action='Ogranicz leczenie. Nakładaj Głębokie Rany na cel, który odzyskuje zdrowie.'
 else if(a.crit.includes(main))action='Nie pozwól na serię ataków. Trzymaj się poza zasięgiem i oszczędzaj kontrolę na wejście strzelca.'
 else if(a.dive.includes(main)||a.burst.includes(main))action='Zostaw unik lub kontrolę na początek ataku. '+action
 else if(dmgType(main)==='mix')action='Ten bohater może zadawać różne typy obrażeń. Sprawdź po śmierci, które przeważają.'
 }else if(a.tanks.length>=2)action='Najpierw przebij się przez pierwszą linię. '+names(a.tanks)+' mogą długo blokować dostęp do tyłów.'
 else if(a.heal.length)action='Ogranicz leczenie wroga. Nakładaj Głębokie Rany na leczony cel.'
 if(s.f.includes(4))action='Poczekaj, aż rywale zużyją kontrolę. Nieustępliwość skraca ogłuszenie, ale nie podrzucenie.'
 if(s.f.includes(1))action='Przeciw odpornościom wybierz przebicie. Jeśli rywale dokładają głównie zdrowie, szukaj obrażeń zależnych od zdrowia.'
 if(s.f.includes(0))action='Nakładaj Głębokie Rany na leczony cel. Nie musisz trafiać samego uzdrowiciela.'
 const info=[['Leczenie',a.heal],['Wskakują na tyły',a.dive],['Silna seria czarów',a.burst],['Trafienia krytyczne',a.crit],['Kontrola',a.cc],['Tarcze',a.shields],['Pierwsza linia',a.tanks]].filter(x=>x[1].length)
 return `<section class="quick"><div class="between"><h2>${icon('users')}Drużyna przeciwna</h2><button class="mint" onclick="editTeam()">${icon('change')}Zmień skład</button></div>
 ${a.op.length?`<p class="hint">Kto sprawia Ci problem? Kliknij portret lub zostaw automat.</p>`:''}
 <div class="foes">${s.en.map((k,i)=>`<button aria-pressed="${!!k&&main===k}" onclick="${k?"dangerPick('"+k+"')":"editTeam("+i+")"}">${k?img(k):'<div class="portrait">+</div>'}<span>${k?name(k):'Dodaj'}</span></button>`).join('')}</div>
 ${a.op.length?`<div class="damageMix" aria-label="Typowe obrażenia według liczby bohaterów">${[[a.ad,'Fizyczne','#79b8ff'],[a.ap,'Magiczne','#c1a0ff'],[a.mix,'Mieszane','#51ddc1']].filter(([a])=>a.length).map(([v,t,col])=>'<span style="color:'+col+';flex:'+v.length+'">'+t+' · '+v.length+'</span>').join('')}</div><div class="advice"><div class="between"><b class="row mint">${icon('spark')}${main?'Priorytet · '+name(main):'Automatyczna analiza'}</b>${main?'<button onclick="dangerPick(s.danger)">Wróć do auto</button>':''}</div><p>${action}</p></div>
 <div class="quickfix"><span>Co się dzieje w walce?</span><small>Opcjonalnie</small></div><div class="chips">${[[1,'Nie mogę przebić tanków'],[0,'Za dużo się leczą'],[4,'Ciągle mnie blokują']].map(([n,t])=>`<button class="chip ${s.f.includes(n)?'active':''}" aria-pressed="${s.f.includes(n)}" onclick="toggle(${n})">${t}</button>`).join('')}</div>
 <details><summary>Co wykryto w składzie?</summary>${info.map(([t,l])=>'<div class="risk"><span>'+t+'</span><b>'+names(l)+'</b></div>').join('')}<p class="hint">To ocena na podstawie typowych umiejętności bohaterów. Planer nie odczytuje statystyk z gry.</p></details>`:'<p>Dodaj przeciwników, by dopasować zakupy do ich składu.</p>'}</section>`
}
let draft,slot
function editTeam(pos){draft=s.en.slice();slot=pos??draft.indexOf(null);show('<h2>Wybierz przeciwników</h2><div class="foes" id="lineup"></div><div class="between"><small id="status"></small><button class="mint" onclick="draft.fill(null);slot=0;fillTeam()">Wyczyść skład</button></div><input type="search" class="field" placeholder="Szukaj bohatera…" aria-label="Szukaj rywala" oninput="listTeam()"><div class="mini" id="choices"></div><button class="btn primary" style="margin-top:16px" onclick="applyTeam()">Zastosuj skład</button>');fillTeam()}
function fillTeam(){
 $('#lineup').innerHTML=draft.map((k,j)=>`<button aria-label="${k?'Usuń '+name(k):'Miejsce '+(j+1)}" aria-pressed="${slot===j}" onclick="draft[${j}]=null;slot=${j};fillTeam()">${k?img(k):'<div class="portrait">+</div>'}<span>${k?name(k)+' ×':'Dodaj'}</span></button>`).join('')
 $('#status').textContent=slot===-1?'Pełny skład · kliknij portret, by wymienić':draft.filter(Boolean).length+' / 5 · wybierz kolejnego rywala'
 $('article input').value='';listTeam();if(slot>=0)$('article input').focus()
}
function listTeam(){
 let q=$('article input').value
 $('#choices').innerHTML=slot===-1?'':Object.keys(C).filter(k=>!draft.includes(k)&&match(k,q)).map(k=>`<button onclick="draft[slot]='${k}';slot=draft.indexOf(null);fillTeam()">${img(k)}${name(k)}</button>`).join('')||'<small>Brak wyników</small>'
 $('#choices').scrollTop=0
}
function applyTeam(){if(draft.join()!=s.en.join()){s.en=draft.slice();s.f=[];s.danger=''}modal.close();render()}
function plan(){
 let {c,role,items,en,mr,armor,f}=s,g=group(c),a=threats(),has=i=>f.includes(i),ap=inList(g,'burn mage apfight nash'),ad=inList(g,'adc ez hit wind assassin fighter'),tank=inList(g,'tank guard'),support=page!==4&&role===4,healer=g==='heal',path=[],reason={},t=target(),foe=t?name(t):'Wybrany cel'
 const {main,kind,heavy}=pressure(a),physical=kind==='ad',magic=kind==='ap',cc=has(4)||a.cc.length>=3,bulk=has(1)||a.tanks.length>=2||front(t||''),healing=has(0)||a.heal.length>0
 function add(k,r){if(page===4&&k===3026){k=ad&&g==='fighter'?6333:6673;r=(main?'Priorytet · '+name(main)+'. ':'')+'W walce na moście wybierz ochronę przed szybką eliminacją. '+short(k)}if(c==="Cassiopeia"&&boots.includes(k))return;if(!I[k]||conflict(k,items.concat(path)))return;path.push(k);reason[k]=r||short(k)}
 const p=profile(c);let list=[...p.items,...(custom[c]||base[g])]
 if(tank&&support)list=[...p.items,...base.guard]
 if(tank&&!support&&g==='guard'&&page!==4)list=base.tank
 let core=list[0],intro=p.tip
 if(g==='burn'&&core===6653)intro='Podpalenie zależy od maksymalnego zdrowia wroga. '+(a.tanks.length?'To dobry początek przeciw wytrzymałym celom ('+names(a.tanks)+').':'Przedłużaj efekt, regularnie trafiając zaklęciami.')
 if(page!==4&&role===1&&!items.length)intro='Po zakupie towarzysza dżungli celuj w ten pierwszy pełny przedmiot. '+intro
 if(tank&&magic&&!support&&a.ap.length){core=6664;intro='Przewaga obrażeń magicznych ('+names(a.ap)+'). Odporność na magię ograniczy straty, a aura przyspieszy czyszczenie fal.'}
 if(support&&!items.some(k=>exclusive[9].includes(k)))add(3865,'Zacznij od zadania wsparcia. Po jego wykonaniu zastąp Atlas wybranym ulepszeniem.')
 let finished=items.some(k=>I[k][2]>=2000&&!boots.includes(k))
 if(page===4){
 boostBuild(add)
 const [duo,gear,whyLink]=linkBuild();if(duo.every(i=>s.taken.includes(i)))add(gear,whyLink)
 if(!finished&&g==='burn'&&core===6653){core=6653;intro='Na moście łatwo podpalić kilku przeciwników jednym czarem. Obrażenia rosną wraz z ich maksymalnym zdrowiem.'}
 if(!finished&&g==='mage'&&!custom[c]&&bulk){core=2503;intro='W walkach z wytrzymałą pierwszą linią zyskujesz manę i podpalenie. Później dołóż Liandry’ego.'}
 if(!finished&&g==='tank'&&a.tanks.length>=2&&!magic){core=3084;intro='Wielu wrogów walczy w zwarciu. Przełączaj cele i zbieraj ładunki Stalowego Serca.'}
 if(!finished&&healer){core=6617;intro='Na jednej alei bohaterowie często stoją blisko siebie. Wykorzystaj dodatkowe leczenie lub tarcze.'}
 if(s.taken.includes(51)&&ap)add(6653,'Twoje ulepszenie pozwala podpaleniu Liandry’ego trafiać krytycznie.')
 if(s.taken.includes(61)&&ap)add(6653,'Kolejne podpalenia współgrają z Piekielnym Przewodnikiem i odnowieniem czarów.')
 if(s.taken.includes(120)&&inList(g,'hit adc'))add(3124,'Dodatkowe aktywacje efektów przy trafieniu wzmacniają wartość szybkich ataków.')
}
if(!finished&&!main&&!f.length)add(core,intro)
 let boot=ap?3020:inList(g,'adc hit wind')?3006:tank||g==='fighter'?3047:3158
 let bootText=short(boot)
 if(cc||magic&&(tank||g==='fighter')){boot=3111;bootText=(a.cc.length?'Kontrolę nakładają m.in. '+names(a.cc)+'. ':'')+'Odporność ogranicza magię, a nieustępliwość skraca m.in. ogłuszenia i unieruchomienia. Nie skróci podrzucenia.'}
 else if(physical&&(tank||g==='fighter'||a.crit.length>=2)){boot=3047;bootText='Pancerz i ograniczenie obrażeń od ataków przydadzą się przeciw '+(names(a.crit)||names(a.ad)||'wrogim strzelcom')+'.'}
 const dangerAD=main?physical:physical&&heavy||a.dive.length>=2&&!magic,dangerAP=main?magic:magic&&heavy||a.burst.length>=2&&!physical
 function protect(){
 if(dangerAD||dangerAP){
 let vs=main?name(main):dangerAD?names(a.dive)||names(a.ad):names(a.burst)||names(a.ap)
 let k=healer?(dangerAD?3190:3222):tank?(dangerAD?(a.crit.length?3143:3075):2504):ap?(dangerAD?3157:3102):dangerAD?(g==='fighter'?6333:3026):3156
 add(k,(vs?'Zagrożenie ze strony '+vs+'. ':'')+({3157:'Użyj stazy przed najgroźniejszym ciosem. Pancerz zmniejszy też obrażenia fizyczne.',3102:'Tarcza blokuje pierwsze zaklęcie, a odporność ogranicza obrażenia magiczne.',3026:'Pancerz i wskrzeszenie dają drugą szansę po ataku na tylną linię.',3156:'Tarcza przed magią zabezpieczy cię przy niskim zdrowiu bez rezygnowania z AD.',3143:'Zmniejsz obrażenia od trafień krytycznych.',2504:'Tarcza magiczna pomaga przetrwać pierwszą serię zaklęć.'}[k]||short(k)))
 }}
 if(has(4)){
 if(!items.some(x=>boots.includes(x)&&x!==1001))add(3111,bootText)
 else if(ap)add(3102,'Tarcza magii blokuje pierwsze zaklęcie. Zachowaj ją na kluczowe ogłuszenie lub urok, unikając słabszych pocisków.')
 else if(ad)add(3139,'Aktywuj po trafieniu kontrolą. Oczyszczenie nie działa na podrzucenie.')
 else if(healer)add(3222,'Aktywacja usuwa wiele efektów kontroli. Użyj jej, gdy możesz jeszcze rzucać czary.')
 else add(3190,'Tarcza pozwoli przetrwać serię obrażeń. Użyj jej przed wejściem pod kontrolę.')
 }
 if(main&&!a.heal.includes(main)&&!has(0)&&!has(1))protect()
 if(has(1)&&!tank&&!healer&&!has(0)){
 if(ap)add(3135,'Ciężko przebić pierwszą linię. Kostur pomija 40% odporności na magię. Jeśli wróg buduje głównie zdrowie, wybierz Liandry’ego.')
 if(ad)add(g==='fighter'?3071:inList(g,'ez assassin')?6694:healing?3033:3036,'Przeciw opancerzonym celom przyda się procentowe przebicie lub redukcja pancerza. Przy samym zdrowiu rozważ Ostrze Zniszczonego Króla.')
 }
 if(!has(0)&&!(main&&a.heal.includes(main))&&(cc||!finished||items.length<=1))add(boot,bootText)
 if(healing&&(has(0)||a.heal.includes(main)||a.heal.length>=2||items.length>=3)&&!items.some(x=>[3916,3165,3075,3076,3033,6609,3123].includes(x))){
 let k=tank?3075:ap||healer?3165:inList(g,'fighter assassin ez')||items.some(x=>exclusive[2].includes(x))?6609:3033
 add(k,(a.heal.length?'Leczenie w składzie wroga ('+names(a.heal)+'). ':'')+(tank?'Głębokie Rany zadziałają tylko na wrogów, którzy cię zaatakują.':'Nakładaj Głębokie Rany na leczony cel, aby zmniejszyć odzyskiwanie zdrowia.')+(k===3033?' Zyskujesz też 30% przebicia pancerza.':'')+' Jeśli efekt jest już regularnie nakładany, możesz pominąć ten zakup.')
 }
 if(page===4&&finished&&items.length>=2&&!main&&!f.length){
 const targets=resists(ap?'SpellBlock':'Armor')
 if(targets.length&&(ap||ad)){
 let pen=ap?3135:g==='fighter'?3071:inList(g,'ez assassin')?6694:healing?3033:3036
 add(pen,'Wykryto '+(ap?'odporność na magię':'pancerz')+' w ekwipunku: '+names(targets)+'. '+short(pen))
 }
}
 if(!main&&!f.length&&items.includes(core)&&!items.includes(p.items[1])&&(!s.armored||!ap&&!ad||inList(c,'Ezreal Corki Jayce Ryze Kassadin Anivia Cassiopeia'))&&!(dangerAD||dangerAP))add(p.items[1],p.tip+' '+short(p.items[1]))
 protect()
 if(ap&&s.armored)add(3135,'Przewiduję wytrzymałą pierwszą linię ('+names(a.tanks)+'). Kostur pomija 40% odporności na magię. '+(items.includes(6653)?'Wzmacnia również podpalenie Liandry’ego. ':'')+'Jeśli rywale nie kupują odporności, rozważ Rabadona.')
 if(ad&&s.armored){let k=g==='fighter'?3071:inList(g,'ez assassin')?6694:3036;add(k,'Przeciw pierwszej linii ('+names(a.tanks)+') warto przygotować się na pancerz. '+(k===3071?'Kolejne trafienia obniżają go także dla sojuszników.':'Procentowe przebicie zyskuje na wartości, kiedy rywale dokupują pancerz.'))}
 if(a.shields.length>=2&&inList(g,'assassin ez fighter'))add(6695,'Tarcze wrogów ('+names(a.shields)+') przechwytują część obrażeń. Osłabiaj je, zanim wyprowadzisz całą serię.')
 if(bulk){if(ap)add(6653,'Podpalenie skaluje się z maksymalnym zdrowiem wroga. To dobry wybór na wytrzymałą pierwszą linię.');if(inList(g,'adc hit wind')&&c!=='Jhin')add(3153,'Częste ataki zadają dodatkowe obrażenia zależne od aktualnego zdrowia. Pancerz nadal je zmniejsza.')}
 if(tank&&physical&&!a.crit.length)add(3075,'Pancerz ogranicza obrażenia fizyczne, a kolce karzą bohaterów, którzy stale cię atakują.')
 if(tank&&magic)add(2504,'Wrogowie opierają się na obrażeniach magicznych. Przyjmij pierwszą serię dzięki tarczy.')
 if(tank&&a.crit.length>=2)add(3143,'Ogranicz obrażenia krytyczne od '+names(a.crit)+'.')
 if(healer&&cc)add(3222,'Oczyść sojusznika z kontroli, zanim wróg wykorzysta unieruchomienie.')
 add(core,intro)
 add(boot,bootText)
 if(support&&ap)add(3116,'Spowolnienia ułatwią złapanie celu i odwrót.')
 for(const id of p.items) add(id,p.tip+" "+short(id))
 if(ap&&!s.armored&&items.some(k=>I[k][5].includes('SpellDamage')&&I[k][2]>1900))add(3089,'Nie zakładam tu wysokiej odporności na magię. Zwiększ całkowite AP o 30%. Zysk zależy od przeliczników zaklęć. Jeśli rywal dokupi MR, porównaj Kostur Pustki.')
 for(let k of [...list,...(ap?[4645,4629,3157,3089,3102,3116]:ad?[3072,3026,6333,3814,3161,6692]:[3109,3190,3065,3083,4401,3742])])add(k,k===3116?'Obrażenia z umiejętności spowalniają cel, co ułatwia trafienie kolejnym zaklęciem.':short(k))
 return {path:path.slice(0,6-items.length),reason}
}
function comboBox(c){
 const rows=clipList(c),tip=rows[0].explain
 return `<section class="combobox"><div class="between"><h2>${icon('zap')}Combo · ${name(c)}</h2><button class="mint" onclick="go(3)">Comba i nagrania</button></div>${rows.slice(0,2).map(({seq:keys,label},i)=>'<button class="seq inlineCombo" onclick="go(3);selectClip('+i+')"><small>▶ '+label+'</small><div class="keys">'+(keys?keys.split(' '):[]).map(key=>'<kbd class="k'+key[0]+'">'+key+'</kbd>').join('')+'</div></button>').join('')}<p>${tip}</p><small>AA = zwykły atak · Cyfra oznacza kolejny etap czaru.</small></section>`
}
let comboHero='',comboFilter=''
