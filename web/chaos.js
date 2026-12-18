let A,synergy,bridge,rift,normal,mayhem,chaosTab=0,rarity='',needle=''
const colors={silver:'Srebrne',gold:'Złote',prismatic:'Pryzmatyczne'}
const fresh=()=>({...initial(),items:[],offers:[null,null,null],taken:[],goal:0,manual:false,armor:180,mr:130})
function switchMode(i){
 if(page===4)mayhem=s;else normal=s
 if(i===4){I=bridge;s=mayhem}else{I=rift;s=normal}
}
const augItems={26:[3031],30:[4646],35:[6676],49:[3084],53:[6333],74:[3089,3157],77:[3157],113:[3068],133:[3078],145:[3068,6664],179:[3074],199:[6610],231:[124011]}
function boostBuild(add){
 for(let id of s.taken){
 let choices=augItems[id]||[]
 if(id===133&&inList(group(s.c),'mage burn nash apfight'))choices=[3100]
 if(id===113&&threats().ap.length>threats().ad.length)choices=[6664]
 if(id===113&&s.items.some(x=>x===3068||x===6664))continue
 if(id===133&&s.items.some(x=>[3078,3100,6662].includes(x)))continue
 for(let x of choices)add(x,'Wybrano „'+A[id][0]+'”. '+A[id][5]+' Ten zakup pozwala wykorzystać ulepszenie lub zbliża do wykonania zadania.')
 }
}
function rankAug(i,a){
 const c=s.c,g=group(c),caster=inList(g,'mage burn apfight nash'),marks=inList(g,'adc hit wind'),tank=inList(g,'guard tank'),heal=g==='heal',fight=inList(g,'fighter apfight wind assassin'),auto=marks||fight||g==='ez'||g==='nash',ad=marks||inList(g,'assassin fighter ez'),burn=g==='burn'||s.items.includes(6653),bulk=a.tanks.length>=2||s.f.includes(1),dive=a.dive.length+a.burst.length>=2||!!s.danger,poke=inList(c,'Ezreal Lux Varus Jayce Ziggs Xerath Velkoz Nidalee Kaisa Jhin Mel Zoe Hwei Caitlyn Ashe Seraphine Karma Zilean Morgana Brand Zyra Smolder'),dash=inList(c,'Ahri Akali Akshan Ambessa Aatrox Azir Belveth Briar Camille Corki Diana Ekko Ezreal Fiora Fizz Galio Gnar Gragas Graves Gwen Irelia JarvanIV Jax Jayce Kaisa Kalista Kassadin Katarina Kayn Khazix Kindred Leblanc LeeSin Leona Lissandra Lucian Malphite Naafiri Nilah Pantheon Pyke Qiyana Rakan Renekton Riven Samira Tristana Vayne Vi XinZhao Yasuo Yone Zed Zeri Zac'),cc=tank||inList(c,'Amumu Annie Ahri Anivia Ashe Brand Darius Galio Irelia Kennen Lissandra Lux Morgana Neeko Ryze Seraphine Sona Swain Syndra Veigar Zyra Jax Riven Vi Renekton Sett Aatrox'),has=x=>s.taken.includes(x)
 let score=43+Math.min(11,A[i][4]*.19),why='Opcja sytuacyjna. Sprawdź, czy w tej walce regularnie aktywujesz jej efekt.'
 const fit=(yes,n,t)=>{score+=yes?n:-19;if(yes)why=t}
 if([0,2,3,5,8,11,13,19,28,29,39,46,65,66,73,102,147,153,160,177,186].includes(i))fit(caster||g==='ez'||poke||heal&&[3,5,8,13,19].includes(i),28,'Częste trafienia zaklęciami na wąskim moście pozwalają regularnie wykorzystać efekt.')
 if([6,59,149].includes(i))fit(ad,23,'Wzmacnia fizyczny wariant obrażeń twojej postaci.')
 if([15,40,69,88,155].includes(i))fit(caster||heal,23,'Twoje umiejętności korzystają z dodatkowej mocy umiejętności.')
 if([7,14,17,24,34,41,44,48,72,75,79,108,110,120,124,126,135,141,154,156,163,166,182].includes(i))fit(auto,marks?35:20,'Możesz regularnie atakować między czarami, więc skorzystasz z efektów kolejnych trafień.')
 if([44,72,75,166].includes(i)&&marks){score+=9;why='Dłuższy dystans pozwala atakować zza pierwszej linii i unikać kontroli.'}
 if([26,35,36,42,84,122].includes(i))fit(g==='adc'||g==='wind'||has(0)||has(51)||s.items.includes(3031),29,'Łączy się z trafieniami krytycznymi w twoim zestawie.')
 if([18,21,47,49,55,68,70,78,81,92,93,113,125,136,145,146,189,191,202,204,220].includes(i))fit(tank||fight, tank?36:20,'W zwarciu łatwo utrzymać kontakt z kilkoma celami i wykorzystać premię pierwszej linii.')
 if([85,117,142,148,164,206].includes(i))fit(cc,33,'Twoja kontrola tłumu pozwala uruchamiać efekt podczas walk drużynowych.')
 if([139,165,183,190,198,201,209,210,211,212,215,217,223,224,226,228,230,231].includes(i))fit(heal||inList(c,'Lux Morgana Ivern Orianna Senna Nidalee Taric Rakan'),heal?36:19,'W grupie łatwo regularnie leczyć lub osłaniać kilku graczy.')
 if([58,95,138,174,214].includes(i))fit(dash,30,'Doskok pozwala aktywować efekt w trakcie normalnego combo.')
 if([9,33,57,60,67,82,87,121,127].includes(i))fit(!has(25)&&!inList(c,'Jayce Udyr Elise Nidalee'),inList(c,'Brand Malphite Kennen Fiddlesticks MissFortune Amumu Seraphine Karthus Lux Orianna Ashe')?35:18,'Twoje R może zmienić wynik walki na moście. Wykorzystaj je, kiedy wrogowie się zgrupują.')
 if([56,112].includes(i))fit(poke,34,'Możesz trafiać z dystansu bez wchodzenia pod kontrolę wroga.')
 if(i===25)fit(inList(c,'Ezreal KogMaw')&&!s.taken.some(k=>[9,33,57,60,67,82,87,121,127].includes(k)),19,'Rozważ tylko wtedy, gdy chcesz grać bez R.')
 if(i===51||i===61){fit(burn||i===61&&caster,38,'Długie podpalenia i obrażenia w czasie utrzymują presję nawet po wycofaniu.');if(s.items.includes(6653))score+=5}
 if(i===86)fit(caster&&auto||inList(c,'Kayle Teemo Kaisa'),34,'Twoja postać może łączyć AP z regularnymi atakami.')
 if(i===61&&!burn&&caster)score-=14
 if(i===51&&burn)score+=6
 if(i===185)fit(inList(c,'Veigar Nasus Smolder Sion Thresh Chogath Senna AurelionSol Kindred Bard Swain'),40,'Twoja postać gromadzi trwałe ładunki podczas meczu.')
 if(i===192)fit(inList(c,'Zyra Malzahar Heimerdinger Shaco Annie Yorick Ivern'),34,'Zwiększa wartość twoich przywołanych jednostek.')
 if(i===25&&!inList(c,'Ezreal KogMaw')){score=14;why='Stracisz dostęp do superumiejętności. Jeżeli opierasz na niej walkę, wybierz inną ofertę.'}
 if(i===96)fit(inList(c,'Garen Katarina Samira Darius Wukong MonkeyKing Tryndamere'),29,'Masz atak obrotowy. Sprawdź w opisie w grze, który czar obejmuje premia.')
 if([54,80,37,22,66].includes(i)&&(bulk||s.armored)&&!heal){score+=i===54||i===80?33:12;why='Przeciw wytrzymałym celom '+(a.tanks.length?'('+names(a.tanks)+') ':'')+'liczy się skuteczność w długiej walce i przebijanie obrony.'}
 if([27,55,136,168,219,121].includes(i)&&dive){score+=27;why='Pomoże przeżyć wejście przeciwnika i zdążyć z kolejną serią umiejętności.'}
 if(i===44||i===72||i===75){if(g==='wind'){score-=16;why='Bonus zasięgu nie zastąpi obrażeń w zwarciu.'}}
 if(i===91||i===123)fit((i===91?a.ad:a.ap).length>=3,tank?38:22,'Ten rodzaj odporności pasuje do dominujących obrażeń przeciwników.')
 if(augItems[i]){let match=augItems[i].some(k=>s.items.includes(k));if(match){score+=40;why='Masz już pasujący przedmiot, więc nie musisz zmieniać kolejności zakupów.'}else if(i===74||i===77||i===30)fit(caster,25,'Pasujący przedmiot mieści się w zestawie AP.');else if([53,133,179,199].includes(i))fit(fight||g==='ez',23,'Przyda się, jeśli zbudujesz wskazany przedmiot.')}
 if([1,10,32,71].includes(i)){score=i===1?73:i===71&&s.taken.length?25:55;why='Wynik jest losowy. Nie masz gwarancji synergii z obecnym zestawem.'}
 if(s.f.includes(4)&&[55,87,168,121].includes(i)){score+=25;why='Pomaga ograniczyć wpływ kontroli wroga na twoją walkę.'}
 if(s.danger&&[91,123,136,168,219,121].includes(i)&&((i===91&&pressure(a).kind==='ad')||(i===123&&pressure(a).kind==='ap')||![91,123].includes(i))){score+=12;why='Dodatkowa ochrona pomaga przetrwać atak. Priorytet · '+name(s.danger)+'.'}
 if(s.goal===1&&[0,2,6,14,22,28,34,37,40,41,46,51,54,61,66,80,86,110,141,148,163,200].includes(i))score+=9
 if(s.goal===2&&[18,21,27,55,91,92,123,136,138,142,155,168,170,213,219].includes(i))score+=17
 if(s.goal===3&&[2,3,5,8,13,19,44,56,66,72,75,112,147,153].includes(i))score+=11
 let bad=false
 for(const [ids,type] of synergy[c]||[]){
 if(!ids.includes(i))continue
 if(type==='trap'&&ids.every(k=>k===i||has(k)))bad=true
 if((type==='god'||type==='strong')&&ids.every(k=>k===i||has(k))){score=Math.max(score,type==='god'?99:86);why='Wyróżniona synergia dla postaci '+name(c)+' w zestawieniu ARAM Mayhem. '+A[i][5]}
 const partners=ids.filter(k=>k!==i&&has(k))
 if(partners.length&&type!=='trap'){score+=14;why='Tworzy zestaw z wybranym ulepszeniem „'+A[partners[0]][0]+'”. '+A[i][5]}
 }
 if([1,10,32,71].includes(i))why='Wynik jest losowy. Po losowaniu wpisz faktycznie uzyskane ulepszenia.'
 const [pair,gear,whyPair]=linkBuild()
 if(pair.includes(i)&&(s.items.includes(gear)||pair.some(has))&&!has(i)){score+=14;why=whyPair}
 if(bad){score=18;why='Zestawienie ARAM Mayhem oznacza tę kombinację jako pułapkę dla tej postaci.'}
 if(has(25)&&[9,33,57,60,67,82,87,121,127,191].includes(i)){score=0;why='Wybrane ulepszenie blokuje R, więc nie wykorzystasz tego efektu.'}
 return {i,score,tier:score>=90?'S+':score>=78?'S':score>=65?'A':score>=40?'B':'C',why}
}
function ranking(){return A.map((_,i)=>({i,...focusScore(i,scenario)})).sort((x,y)=>y.score-x.score)}
const augIcon=i=>`<span class="augIcon ${A[i][3]}">${A[i][2]?'<img alt="" src="aug/'+A[i][2]+'.png">':icon('shield')}</span>`
const badge=x=>'<b class="grade g'+x.tier[0]+'">'+x.tier+'</b>'
function chaosHeader(){return `<div class="between heading"><h1>ARAM: Chaos</h1><button class="muted" onclick="reset()">${icon('reset')}Resetuj</button></div><div class="switcher">${['Ulepszenia','Build i przeciwnicy','LIVE'].map((t,j)=>`<button class="${chaosTab===j?'active':''}" onclick="chaosView(${j})">${icon(j?'bag':'spark')}${t}</button>`).join('')}</div>`}
function chaosView(j){chaosTab=j;history.replaceState(null,'',j===2?'#live':'#aram');render();window.scrollTo(0,0)}
function augDetails(i){
 let x=focusScore(i,scenario),v=A[i]
 show(`<div class="row augTitle">${augIcon(i)}<div><h2>${v[0]}</h2><small>${v[1]} · ${colors[v[3]]}</small></div>${badge(x)}</div><p class="copy">${v[5]}</p><h3>Dopasowanie · ${name(s.c)}</h3><p class="copy">${x.why===v[5]?'Dopasowanie zależy od twojej postaci i obecnych wyborów.':x.why.replace(' '+v[5],'')}</p>${relatedGear(i)}<small>Wybieralność w próbie: ${v[4].toLocaleString('pl-PL')}% · patch 26.24</small><div class="chips">${s.taken.includes(i)?'<button class="btn" onclick="removeAug('+i+')">Usuń z wybranych</button>':`<button class="btn primary" onclick="takeAug(${i})">Mam to ulepszenie</button>${!s.offers.includes(i)&&s.offers.includes(null)?'<button class="btn" onclick="offer('+s.offers.indexOf(null)+','+i+')">Dodaj do porównania</button>':''}`}</div>`)
}
function takeAug(i){override=false;if(!s.taken.includes(i))s.taken.push(i);s.offers=[null,null,null];modal.close();render()}
function removeAug(i){s.taken=s.taken.filter(k=>k!==i);modal.close();render()}
function offer(slot,i){if(chaosTab===2){s.demo=false;override=true}s.offers[slot]=i;modal.close();render()}
function augSearch(slot){
 show('<h2>Oferta '+(slot+1)+'</h2><input class="field" placeholder="Nazwa polska lub angielska…" type="search" aria-label="Szukaj ulepszenia"><div class="augResults"></div>')
 let q=$('article input'),list=$('article .augResults'),r=ranking()
 function fill(){list.innerHTML=r.filter(({i})=>!s.taken.includes(i)&&!s.offers.includes(i)&&augMatch(i,q.value)).map(x=>augRow(x,'offer('+slot+','+x.i+')')).join('')||'<p>Nie znaleziono ulepszenia w katalogu.</p>'}
 q.oninput=fill;fill();q.focus()
}
const augMatch=(i,q)=>norm(A[i][0]+A[i][1]).includes(norm(q))
function augRow(x,action){let i=x.i;return `<button class="augRow" onclick="${action}">${augIcon(i)}<span><b>${A[i][0]}</b><small>${A[i][1]} · ${colors[A[i][3]]} · ${x.score} pkt</small></span>${badge(x)}</button>`}
function selectedAugs(){return s.taken.map(i=>`<button class="chip" onclick="augDetails(${i})">${augIcon(i)}${A[i][0]}</button>`).join('')}
function chaosPage(){
 const offered=ranking().filter(x=>s.offers.includes(x.i)),best=offered[0]
 main.innerHTML=chaosHeader()+goalPicker()+`<div class="grid chaosGrid"><div class="stack"><section class="profile"><div class="hero" style="background-image:linear-gradient(90deg,#0d1624,#0d16249a 45%,transparent 86%),url(art/${s.c}.webp)"><div class="label">Twój bohater</div><b>${name(s.c)}</b><div class="row"><button class="btn" onclick="pick(-1)">${icon('change')}Zmień postać</button></div></div><div class="enemyBar"><div class="row">${s.en.map((k,j)=>`<button aria-label="Rywal ${j+1}" onclick="editTeam(${k?-1:j})">${k?img(k):'+'}</button>`).join('')}</div><button class="mint" onclick="chaosView(1)">Analiza rywali</button></div></section>
 <section class="offers"><div class="between"><h2>${icon('spark')}Co wybrać?</h2>${best?'<button class="muted" onclick="s.offers=[null,null,null];render()">Wyczyść</button>':''}</div><p>Wpisz do trzech ulepszeń, które widzisz w grze.</p><div class="picks">${s.offers.map((i,j)=>i===null?`<button class="empty" onclick="augSearch(${j})">${icon('plus')}Oferta ${j+1}</button>`:`<div class="chosen ${best.i===i?'topPick':''}"><button aria-label="Usuń ofertę ${j+1}" class="remove" onclick="offer(${j},null)">×</button><button onclick="augDetails(${i})">${augIcon(i)}${A[i][0]}${badge(offered.find(x=>x.i===i))}</button></div>`).join('')}</div>
 ${best?`<div class="decision"><div class="label">${goals[priority]} · ${best.score} pkt</div><h2>${A[best.i][0]}</h2><p>${best.why}</p>${best.score<65?'<p>To najlepsza z wpisanych opcji, ale dopasowanie jest słabe. Przerzut nie gwarantuje lepszej oferty.</p>':''}<button class="btn primary" onclick="takeAug(${best.i})">Wybieram to ulepszenie</button></div>`:''}</section>
 ${linkPanel()}<section><h2>Wybrane ulepszenia</h2><div class="chips">${selectedAugs()||'<p>Dodaj posiadane ulepszenia z rankingu, aby uwzględnić je w kolejnych wyborach.</p>'}</div></section>${comboBox(s.c)}</div>
 <section class="rankPanel"><div class="between"><h2>${icon('gem')}Ranking · ${name(s.c)} · ${goals[priority]}</h2><button class="mint" onclick="chaosHelp()">Jak oceniamy?</button></div><input class="field" type="search" placeholder="Szukaj ulepszenia…" aria-label="Filtruj ranking" oninput="needle=this.value;augList()"><div class="rarities"></div><div id="ranklist"></div></section></div>`
 $('main input').value=needle;augList()
}
function augList(){
 $('.rarities').innerHTML=Object.entries({'':'Wszystkie',...colors}).map(([k,t])=>`<button class="chip ${rarity===k?'active':''}" onclick="rarity='${k}';augList()">${t}</button>`).join('')
 let l=$('#ranklist');l.innerHTML=ranking().filter(x=>!s.taken.includes(x.i)&&(!rarity||A[x.i][3]===rarity)&&augMatch(x.i,needle)).map(x=>augRow(x,'augDetails('+x.i+')')).join('')||'<p>Brak wyników. Zmień filtr lub wyszukaj po angielsku.</p>';l.scrollTop=0
}
function chaosHelp(){show('<h2>Oceny w ARAM: Chaos</h2><p class="copy">Ranking zależy od wybranego celu i wariantu. Punkty to ocena regułowa od 0 do 99. W trybie obrażeń litera opisuje dopasowanie ogólne, a punkty precyzują wynik dla wybranego rodzaju walki.</p><p class="copy">S+ i S oznaczają najlepsze dopasowanie, A dobry wybór, B opcję sytuacyjną, a C słabe połączenie. Przy B lub C rozważ przerzut, jeśli masz go do dyspozycji.</p><p>Ocena jest orientacyjna. Uwzględnia typ postaci, priorytet, rywali, wybrane przedmioty i wybrane synergie. Popularność ma niewielki wpływ. Nie jest to procent wygranych.</p><p class="copy">Oferty można wpisać ręcznie lub odczytać z panelu LIVE. Katalog obejmuje różne postacie i warianty. W przypadku ulepszeń konkretnych zaklęć sprawdź w grze, którego czaru dotyczy oferta. Kliknij ocenę, aby poznać szczegóły. Wybrane ulepszenia przedmiotów wpływają na build.</p><p>Dane z ograniczonej próby z 16.12.2026. Oceny i polskie skróty opisów opracowano w ItemLab.</p>')}
function bridgeTips(){
 let g=group(s.c),a=threats(),safe=inList(g,'heal mage adc hit burn nash ez')
 let guide=safe?'Zostań za falą i atakuj najbliższy bezpieczny cel. Zostaw umiejętność obronną na doskok.':'Zaczekaj na najważniejsze zaklęcia kontroli. Śnieżką oznacz cel i doskocz dopiero, gdy reszta drużyny może dołączyć.'
 if(s.c==='Brand')guide='Użyj W na fali i rozprowadź podpalenie za pomocą E. Gdy wrogowie staną blisko siebie, użyj R. Zachowaj Q na doskok.'
 return `<section><h2>${icon('spark')}Plan na most</h2><p class="copy">${guide} ${a.dive.length&&safe?'Uważaj na wejście z boku ('+names(a.dive)+').':''}</p><small>Proponowana kolejność dotyczy pełnych przedmiotów. Dopasuj zakupy do złota po odrodzeniu.</small><div class="chips">${selectedAugs()}<button class="chip active" onclick="chaosView(0)">Zmień ulepszenia</button></div></section>`
}
