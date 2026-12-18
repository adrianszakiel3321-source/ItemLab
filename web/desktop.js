const connected=location.hostname==='127.0.0.1',modes=['Combo','Długa walka','Tanki']
let scenario=1,reading=false,override=false,prevCards='',lastMatch='',stateText='',busy=false,compact=false
function loadDemo(){
 Object.assign(s,{c:'Brand',items:[6653],offers:demoOffers[priority].slice(),taken:[],demo:true,danger:'',f:[]})
 override=false
}
function dmgScore(i,m){
 const {c,items,taken}=s,[hero,g,base,[pair,gear]]=desktopDB[2][c],family=desktopDB[3][i],utility=desktopDB[4].includes(i)
 let fit=base[i],notes=[]
 const bonus=(n,t)=>{fit+=n;notes.push(t)},has=(...ids)=>ids.includes(i),own=(...ids)=>ids.some(k=>items.includes(k))
 const burn=g==='burn'||own(6653),crit=own(3031,3032,3046,3085,6676,3094,6675,6673)||taken.includes(122),onhit=own(3153,3124,3115,3091,6672),atk=inList(g,'adc hit wind fighter ez nash')
 if(pair.includes(i)&&own(gear))bonus(9,'Synergia · '+name(gear)+'.')
 if(pair.includes(i)&&pair.some(x=>x!==i&&taken.includes(x)))bonus(10,'Uzupełnia wybraną parę ulepszeń.')
 for(const [ids,type] of synergy[c]||[])if(ids.includes(i)&&ids.length>1&&ids.every(x=>x===i||taken.includes(x))){bonus(type==='trap'?-30:9,type==='trap'?'Słaba kombinacja.':'Synergia z posiadanymi ulepszeniami.');break}
 if(i===51&&burn)bonus(6,'Masz źródło obrażeń w czasie.')
 if(i===51&&(crit||taken.includes(0)))bonus(10,'Korzysta z zestawu pod krytyki.')
 if(i===61&&burn)bonus(8,'Podpalenia pomagają szybciej odzyskać czary.')
 if(i===66&&inList(g,'burn mage nash ez'))bonus(11,'Zyskuje przy częstych trafieniach z dystansu.')
 if(has(14,110,120,24)&&onhit)bonus(12,'Masz efekty przy trafieniu.')
 if(has(0,79,120,29,42)&&crit)bonus(9,'Masz już szansę na krytyk.')
 if(i===54&&m===2)bonus(8,'Najwięcej zyskasz przeciw wysokim odpornościom.')
 if(has(163,141,41,182,124)&&atk)bonus(7,'Liczy się liczba ataków w walce.')
 if(has(9,33,57,60,67,82,87,121,127)&&taken.includes(25))return {score:0,tier:'C',why:'Twoje ulepszenie blokuje R.'}
 if(i===78)return {score:0,tier:'C',why:'Spadek obrażeń.'}
 const gearlist=i===133?[3078,3100,6662]:i===113?[3068,6664]:augItems[i]||[]
 if(gearlist.length&&!own(...gearlist))bonus(-22,'Potrzeba pasującego przedmiotu.')
 let weight=(family||(utility?[-26,-23,-24]:[-9,-9,-9]))[m]
 if(utility)notes.push('Głównie ochrona lub użyteczność.')
 else if(!family)notes.push('Ocena ogólna, efekt sytuacyjny.')
 if(has(14,24,41,79,110,120,141,163,182)&&!atk&&!onhit)weight-=14
 if(i===80&&m===0)weight-=9
 return {score:Math.max(1,Math.min(99,Math.round(fit*.56+weight+8))),tier:fit>=90?'S+':fit>=78?'S':fit>=65?'A':fit>=40?'B':'C',why:notes.slice(0,2).join(' ')}
}
function emptyOffer(){s.offers=[null,null,null];s.demo=false;override=false;prevCards='';render()}
function dashboard(){
 const scores=s.offers.map(i=>i===null?null:focusLabels[priority].map((_,j)=>focusScore(i,j)))
 const sorted=scores.filter(Boolean).map(r=>r[scenario].score).sort((a,b)=>b-a),best=sorted[0],diff=best-sorted[1],complete=sorted.length===3
 const top=complete?scores.findIndex(r=>r[scenario].score===best):-1
 main.innerHTML=`<div class="between heading"><h1>ARAM: Chaos <span class="liveWord">LIVE</span></h1><div class="row deskActions">
 <button class="muted" onclick="compact=!compact;dashboard()">${compact?'Pełny widok':'Mini panel'}</button>
 ${!reading?'<button class="btn" onclick="loadDemo();render()">Demo</button>':''}
 <button class="btn primary" onclick="toggleLive()">${icon('spark')}${reading?'Wyłącz LIVE':'Włącz LIVE'}</button></div></div>
 ${goalPicker()}${candidatePanel()}<div class="desktop ${compact?'compact':''}">
 <section class="profile deskHero"><div class="hero" style="background-image:linear-gradient(90deg,#0d1624 0%,#0d1624ce 28%,transparent 86%),url(art/${s.c}.webp)"><div class="label">${reading?'Profil LIVE':s.demo?'Przykładowy zestaw':'Twój bohater'}</div><b>${name(s.c)}</b>
 <div class="row">${!reading?'<button class="btn" onclick="s.demo=false;pick(-1)">'+icon('change')+'Zmień postać</button>':''}<button class="btn" onclick="chaosView(1)">${icon('bag')}Build i rywale</button></div></div>
 <div class="deskItems"><div class="between"><h2>${icon('bag')}Ekwipunek</h2><small>${s.items.length} / 6</small></div><div class="path">${Array.from({length:6},(_,j)=>s.items[j]?`<button title="${name(s.items[j])}" onclick="detail(${s.items[j]})">${img(s.items[j])}</button>`:`<button aria-label="Dodaj przedmiot" onclick="pick(5)">${icon('plus')}</button>`).join('')}</div>
 ${liveDetails()}<div class="between"><h2>${icon('gem')}Moje ulepszenia</h2><button class="mint" onclick="chaosView(0)">Ranking</button></div><div class="chips">${selectedAugs()||'<p>Zaznacz wybraną kartę, aby uwzględnić ją przy kolejnym porównaniu.</p>'}</div></div></section>
 <section class="damageDesk"><div class="between"><h2>${icon('zap')}${goals[priority]} · ${focusLabels[priority][scenario]}</h2><button class="muted" onclick="emptyOffer()">Wyczyść</button></div>
 <div class="statusline"><span id="liveState"></span><small>${reading?(override?'Korekta ręczna':'Odczyt lokalny'):s.demo?'Demo':'Tryb ręczny'}</small></div>
 <div class="liveCards">${s.offers.map((i,j)=>{
 if(i===null)return `<button class="empty deskEmpty" onclick="augSearch(${j})">${icon('plus')} Wybierz kartę ${j+1}</button>`
 const row=scores[j],r=row[scenario],lead=complete&&r.score===best
 return `<div class="dc ${lead?'leader':''}"><div class="between"><small>KARTA 0${j+1}</small>${badge(r)}</div>
 <button class="face" onclick="augDetails(${i})">${augIcon(i)}<b>${A[i][0]}</b></button>
 <div class="dnum">${r.score}<small> pkt</small></div><div class="track"><i style="width:${r.score}%"></i></div>
 <p>${A[i][5]}</p><div class="splitScores">${focusLabels[priority].map((t,k)=>`<div class="between ${k===scenario?'focusD':''}">${t}<b>${row[k].score}</b></div>`).join('')}</div>
 <button class="btn ${lead?'primary':''}" onclick="override=false;takeAug(${i})">Mam tę kartę</button><button class="muted" onclick="augSearch(${j})">Zmień</button></div>`
 }).join('')}</div>
 ${complete?`<div class="whyD"><h3>${diff?'Karta '+(top+1)+' · '+A[s.offers[top]][0]:'Remis punktowy'}</h3><p>${diff?'Przewaga nad drugą opcją wynosi '+diff+' pkt. '+(diff<4?'Wyniki są zbliżone. ':'')+scores[top][scenario].why:'Porównaj warunki aktywacji obu efektów.'}</p></div>`:''}
 <small class="noteD">Punkty opisują dopasowanie do stylu walki. Wynik nie mierzy DPS. Kliknij ikonę, żeby zobaczyć szczegóły.</small></section></div>
 ${compact?'':'<div class="deskMore">'+linkPanel()+comboBox(s.c)+'</div>'}`
 $('#liveState').textContent=reading?stateText:'Porównaj trzy oferty'
}
async function rpc(action){
 const response=await fetch(action,{method:'POST',headers:{'X-ItemLab':'desktop'},cache:'no-store'})
 if(!response.ok)throw Error('offline')
 return response.json()
}
async function toggleLive(){
 if(!connected)return show('<h2>Tryb lokalny</h2><p class="copy">Otwórz START.cmd z rozpakowanego folderu. Do połączenia z grą potrzebny jest Python. Instalator OCR jest osobny.</p>')
 try{
 let d=await rpc(reading?'off':'on')
 reportNow=detected=dismissed=null;reading=d.active;prevCards='';lastMatch='';override=false;stateText='Czekam na mecz'
 if(reading){s.demo=false;s.items=[];s.offers=[null,null,null];s.taken=[];s.en=Array(5).fill(null);s.danger='';s.f=[]}
 render()
 }catch{show('<h2>Brak połączenia</h2><p class="copy">Uruchom ponownie START.cmd.</p>')}
}
async function refreshLive(){
 if(!connected||busy)return
 busy=true
 try{
 const d=await rpc('status')
 if(d.title)document.title=d.title
 if(!prefReady&&Number.isInteger(d.pref)&&!modal.open){
  prefReady=true
  if(priority*3+scenario!==d.pref){applyPref(d.pref);if(page===4)render()}
 }
 if(!reading||!d.active||modal.open)return
 stateText=d.status
 if($('#liveState'))$('#liveState').textContent=stateText
 if(!d.c&&lastMatch){
 reportNow=detected=dismissed=null;
 lastMatch='';prevCards='';override=false;mayhem.offers=[null,null,null];mayhem.taken=[];mayhem.items=[]
 if(page===4){s.offers=[null,null,null];s.items=[];s.taken=[];render()}
 }
 if(page!==4||!d.c||!C[d.c])return
 const id=d.c+':'+d.match
 let change=false
 const updated=JSON.stringify(reportNow)!==JSON.stringify(d.report)
 reportNow=d.report
 if(d.candidate==null)dismissed=null
 if(detected!==d.candidate){detected=d.candidate;change=true}
 if(id!==lastMatch||s.c!==d.c){
 lastMatch=id;s.c=d.c;s.items=[];s.taken=[];s.offers=[null,null,null];s.danger='';s.f=[];override=false;prevCards='';change=true
 }
 const its=d.items.filter(k=>bridge[k]).slice(0,6)
 if(JSON.stringify(its)!==JSON.stringify(s.items)){s.items=its;change=true}
 if(d.en&&JSON.stringify(d.en)!==JSON.stringify(s.en)){s.en=d.en;change=true}
 const key=JSON.stringify(d.cards)
 if(!override&&prevCards!==key){
 prevCards=key
 if(d.cards&&!d.cards.some(i=>s.taken.includes(i))){s.offers=d.cards;change=true}
 else if(!d.cards&&s.offers.some(i=>i!==null)){s.offers=[null,null,null];change=true}
 }
 if(change)render()
 else if(updated&&chaosTab===2){
  const el=$('.liveDetails')
  if(el)el.outerHTML=liveDetails();else dashboard()
 }else if(updated&&chaosTab===1)recommend()
 }catch{if($('#liveState'))$('#liveState').textContent='Połączenie przerwane · uruchom START.cmd'}
 finally{busy=false}
}
if(connected)window.addEventListener('pagehide',()=>{if(reading)fetch('off',{method:'POST',keepalive:true,headers:{'X-ItemLab':'desktop'}}).catch(()=>{})})
if(connected){setInterval(refreshLive,1200);setTimeout(refreshLive,250)}
