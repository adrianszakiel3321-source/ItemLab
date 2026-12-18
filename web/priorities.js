const goals=['Obrażenia','Tankowanie','Kontrola','Wsparcie','Mobilność','Balans']
const focusLabels=[['Combo','Długa walka','Na tanków'],['Pancerz','Wytrzymałość','Odporność na magię'],['Inicjacja','Blokowanie','Ochrona tyłów'],['Leczenie','Ochrona','Wzmocnienia'],['Pościg','Uniki','Odwrót'],['Ofensywa','Uniwersalny','Defensywa']]
const demoOffers=[[51,61,66],[91,55,123],[130,76,157],[190,224,210],[58,233,219],[61,55,130]]
let priority=0,prefReady=false,reportNow=null,detected=null,dismissed=null
function applyPref(n){
 if(!Number.isInteger(n)||n<0||n>17)return
 priority=Math.floor(n/3);scenario=n%3
}
function changePref(g,m){
 prefReady=true;applyPref(g*3+m)
 try{localStorage.setItem('itemlabPriority',String(g*3+m))}catch{}
 if(connected)rpc('pref'+(g*3+m)).catch(()=>{})
 render()
}
function goalPicker(){
 return `<div class="goalBox"><div class="between"><b>Cel ulepszeń</b><small>Zapamiętuję wybór</small></div>
 <div class="goalButtons">${goals.map((v,i)=>`<button aria-pressed="${priority===i}" onclick="changePref(${i},1)">${icon(['zap','shield','spark','users','route','gem'][i])}${v}</button>`).join('')}</div>
 <div class="switcher goalSwitch">${focusLabels[priority].map((t,i)=>`<button class="${i===scenario?'active':''}" aria-pressed="${i===scenario}" onclick="changePref(${priority},${i})">${t}</button>`).join('')}</div></div>`
}
function focusScore(i,m){
 const x=dmgScore(i,m), g=group(s.c),base=desktopDB[2][s.c][2][i]
 const has=(...ids)=>ids.includes(i),frontline=inList(g,'guard tank fighter apfight'),healer=g==='heal'||inList(s.c,'Lux Morgana Orianna Senna Rakan Taric Bard Nidalee')
 const hardCC=inList(g,'guard')||inList(s.c,'Leona Ornn Sion Amumu Sejuani Shen Skarner Rammus Maokai Zac Galio Poppy Gragas Nautilus Rell Sett Darius Vi Aatrox Jax Renekton Kled Warwick Camille JarvanIV XinZhao Malphite')||inList(s.c,'Ahri Annie Brand Ashe Anivia Lissandra Zyra Lux Veigar Morgana Neeko Vex Syndra Jinx Caitlyn Kennen TwistedFate Nami Sona Janna Seraphine')
 const block=has(55,91,92,123,136,142,168,174,183,187,205,206,213,219),life=has(18,21,49,68,78,97,164,220),heal=has(190,209,211,212,224,228,230,231),move=has(50,58,62,95,101,108,128,135,138,178,184,217,219,227,233,234)
 const direct=has(130,157,191,202,229),slow=has(76,201,206,220,232),trigger=has(85,117,142,148,164)
 if(!priority){
   if(i===54&&m===2&&resists(['mage','burn','apfight','nash'].includes(g)?'SpellBlock':'Armor').length){x.score=Math.min(99,x.score+5);x.why='W widocznym ekwipunku rywali są przedmioty z odpornością na twoje obrażenia.'}
   return x
 }
 let pts=Math.min(40,base*.35),reason='Efekt ma niewielki bezpośredni wpływ na ten cel.'
 const add=(n,t)=>{pts+=n;if(t)reason=t}
 if(priority===1){
  if(block)add(43,'Ogranicza straty lub zapewnia osłonę, gdy przyjmujesz obrażenia.')
  if(life)add(40,'Większa pula zdrowia pomaga przetrwać długie starcie.')
  if(has(23,27,36,53,84,87,98,106,109,170,193,195,218))add(31,'Pomaga przeżyć pierwszą serię lub odzyskać zdrowie.')
  if(m===0&&has(91,55,174,205,206))add(i===91?31:12,'Przy częstych obrażeniach fizycznych liczy się dodatkowy pancerz.')
  if(m===2&&has(123,55,174,205,206))add(i===123?31:12,'Odporność na magię pomaga przetrwać serię zaklęć.')
  if(m===1&&(life||has(55,136,142,213,219)))add(13,'Przydaje się przeciw różnym źródłom obrażeń.')
  if((i===91&&m===2)||(i===123&&m===0))add(-23,'Chroni przed innym typem obrażeń niż wybrany.')
  if(frontline&&(life||block))add(5)
  if(i===49&&s.items.includes(3084))add(12,'Masz już Stalowe Serce do wykonania zadania.')
  if(i===200)add(-30,'Utrata zdrowia utrudnia tankowanie.')
 }else if(priority===2){
  if(direct)add(47,'Dodaje kontrolę, która może przerwać ruch przeciwnika.')
  if(slow)add(35,'Spowolnienie ułatwia utrzymanie wroga w zasięgu.')
  if(trigger)add(hardCC?25:4,'To premia po unieruchomieniu. Sama nie wydłuża kontroli.')
  if(has(3,8,19,24,52,83,103)&&hardCC)add(17,'Przyspieszenie może dać dodatkowe użycie czaru kontroli.')
  if(m===0&&has(130,191,202,232,229))add(19,'Pomaga zacząć walkę i zatrzymać grupę rywali.')
  if(m===1&&has(76,188,202,206,220,229))add(22,'Ułatwia zatrzymanie celu w strefie walki.')
  if(m===2&&has(157,130,201,206,229))add(i===157?28:12,'Możesz odciąć przeciwnika od sojusznika.')
  if(i===188)add(21,'Wymaga odrzucenia przeciwnika w kierunku kolejnego celu.')
  if(i===76&&s.items.includes(3116))add(13,'Rylai zapewnia regularne spowolnienia do wzmocnienia.')
 }else if(priority===3){
  if(heal)add(healer?46:20,healer?'Twoja postać może regularnie wzmacniać leczenie lub tarcze.':'Sprawdź, czy masz wymagane leczenie lub tarczę dla sojusznika.')
  if(has(130,165,170,183,198,201,208,210,215,217,223,226,234))add(36,'Efekt pomaga sojusznikom w walce grupowej.')
  if(m===0&&has(190,209,211,212,228,230,231))add(18,'Premia wzmacnia lub pozwala ponowić leczenie i osłony.')
  if(m===1&&has(130,170,183,211,224,226))add(22,'Pomaga ochronić zagrożonego sojusznika.')
  if(m===2&&has(208,210,215,223,224,226,234))add(25,'Pozwala wzmocnić atak, odporności lub ruch drużyny.')
 }else if(priority===4){
  if(move)add(42,'Dodatkowy ruch pomaga zmienić pozycję między atakami.')
  if(m===0&&has(50,58,108,135,178,227,234))add(21,'Przydatne przy skracaniu dystansu.')
  if(m===1&&has(95,128,138,184,233))add(23,'Ułatwia uniknięcie kluczowego zaklęcia.')
  if(m===2&&has(27,138,219,227,233,234))add(24,'Daje możliwość wycofania się z zagrożenia.')
  if(i===99)add(-20,'Koszt mobilności utrudnia zmianę pozycji.')
 }else{
  pts=base*.62+x.score*.24+(block||life||move||direct||healer&&heal?11:0)
  if(m===0)pts=pts*.55+x.score*.45
  if(m===2)pts+=block||life||direct?14:-9
  reason='Łączy dopasowanie do postaci, wpływ na obrażenia i użyteczność w walce.'
 }
 if(has(9,33,57,60,67,82,87,121,127,191)&&s.taken.includes(25)){pts=0;reason='Posiadane ulepszenie blokuje R.'}
 if(pts>0&&(synergy[s.c]||[]).some(([ids,t])=>t!=='trap'&&ids.length>1&&ids.includes(i)&&ids.some(k=>k!==i&&s.taken.includes(k))))pts+=5
 const score=Math.min(99,Math.max(0,Math.round(pts)))
 return {score,why:reason,tier:score>=90?'S+':score>=78?'S':score>=65?'A':score>=40?'B':'C'}
}
function resists(tag){
 if(!reading||!reportNow||page!==4)return []
 return reportNow.foes.filter(x=>x.c&&x.ids.some(id=>bridge[id]?.[5].includes(tag))).map(x=>x.c)
}
function liveDetails(){
 if(!reading||!reportNow)return ''
 const r=reportNow,kda=x=>x.kda.map(v=>v??'–').join('/'),fmt=v=>v??'–'
 return `<div class="liveDetails"><div class="vitals">${[['Poziom',r.me.lv],['K/D/A',kda(r.me)],['Złoto',r.gold],['AD',r.ad],['AP',r.ap]].map(([k,v])=>`<span>${k}<b>${fmt(v)}</b></span>`).join('')}</div>
 <h2>${icon('users')}Rywale i ich przedmioty</h2>
 ${r.foes.map(x=>`<div class="foeLive"><div class="row">${x.c?img(x.c):''}<b>${x.c?name(x.c):'Rywal'} · ${fmt(x.lv)}</b><small>${kda(x)}</small></div><div class="row">${x.ids.map(id=>bridge[id]?`<button aria-label="${name(id)}" title="${name(id)}" onclick="detail(${id})">${img(id)}</button>`:`<small>#${id}</small>`).join('')||'<small>Brak danych o zakupach</small>'}${['Armor','SpellBlock'].map((tag,i)=>x.ids.some(id=>bridge[id]?.[5].includes(tag))?'<em>'+(i?'MR':'Panc.')+'</em>':'').join('')}</div></div>`).join('')}
 <small>Znaczniki dotyczą statystyk widocznych przedmiotów. Pełne odporności rywala mogą być inne.</small></div>`
}
function confirmDetected(ok){
 const i=detected;dismissed=i;detected=null
 if(ok&&i!=null&&!s.taken.includes(i))takeAug(i);else render()
}
function candidatePanel(){
 return reading&&detected!=null&&detected!==dismissed&&!s.taken.includes(detected)?`<div class="candidate"><b>Rozpoznano nazwę · ${A[detected][0]}</b><span>Czy to Twój wybór?</span><button class="btn" onclick="confirmDetected(true)">Tak, dodaj</button><button class="muted" onclick="confirmDetected(false)">Pomiń</button></div>`:''
}
try{applyPref(Number(localStorage.getItem('itemlabPriority')??1))}catch{}
