const clipTimes={"aatrox":[0,10],"ahri":[10,19],"akali":[19,28],"akshan":[28,35],"alistar":[35,43],"ambessa":[43,55],"amumu":[55,60],"anivia":[60,66],"annie":[66,74],"aphelios":[74,88],"ashe":[88,95],"aurelionsol":[95,102],"aurora":[102,110],"azir":[110,118],"bard":[118,154],"belveth":[154,160],"blitzcrank":[160,169],"brand":[169,177],"braum":[177,184],"briar":[184,191],"caitlyn":[191,199],"camille":[199,211],"cassiopeia":[211,217],"chogath":[217,222],"corki":[222,233],"darius":[233,239],"diana":[239,253],"drmundo":[253,263],"draven":[263,267],"ekko":[267,273],"elise":[273,281],"evelynn":[281,286],"ezreal":[286,295],"fiddlesticks":[295,308],"fiora":[308,315],"fizz":[315,320],"galio":[320,327],"gangplank":[327,335],"garen":[335,343],"gnar":[343,346],"gragas":[346,349],"graves":[349,353],"gwen":[353,360],"hecarim":[360,367],"heimerdinger":[367,374],"hwei":[374,381],"illaoi":[381,389],"irelia":[389,396],"ivern":[396,407],"janna":[407,411],"jarvan":[411,416],"jax":[416,423],"jayce":[423,427],"jhin":[427,431],"jinx":[431,435],"ksante":[435,442],"kaisa":[442,452],"kalista":[452,459],"karma":[459,465],"karthus":[465,472],"kassadin":[472,480],"katarina":[480,486],"kayle":[486,495],"kayn":[495,504],"kennen":[504,510],"khazix":[510,516],"kindred":[516,529],"kled":[529,531],"kogmaw":[531,538],"leblanc":[538,550],"leesin":[550,563],"leona":[563,580],"lillia":[580,587],"lissandra":[587,594],"lucian":[594,606],"lulu":[606,611],"lux":[611,622],"malphite":[622,632],"malzahar":[632,638],"maokai":[638,648],"masteryi":[648,656],"mel":[656,660],"milio":[660,665],"missfortune":[665,674],"mordekaiser":[674,681],"morgana":[681,687],"naafiri":[687,697],"nami":[697,714],"nasus":[714,723],"nautilus":[723,736],"neeko":[736,745],"nidalee":[745,752],"nilah":[752,759],"nocturne":[759,767],"nunu":[767,775],"olaf":[775,778],"orianna":[778,783],"ornn":[783,788],"pantheon":[788,803],"poppy":[803,808],"pyke":[808,812],"qiyana":[812,817],"quinn":[817,821],"rakan":[821,827],"rammus":[827,833],"reksai":[833,837],"rell":[837,840],"renata":[840,849],"renekton":[849,852],"rengar":[852,864],"riven":[864,872],"rumble":[872,879],"ryze":[879,885],"samira":[885,896],"sejuani":[896,907],"senna":[907,917],"seraphine":[917,925],"sett":[925,934],"shaco":[934,950],"shen":[950,964],"shyvana":[964,968],"singed":[968,975],"sion":[975,984],"sivir":[984,991],"skarner":[991,995],"smolder":[995,1006],"sona":[1006,1017],"soraka":[1017,1022],"swain":[1022,1034],"sylas":[1034,1043],"syndra":[1043,1050],"tahmkench":[1050,1056],"taliyah":[1056,1066],"talon":[1066,1070],"taric":[1070,1080],"teemo":[1080,1086],"thresh":[1086,1096],"tristana":[1096,1101],"trundle":[1101,1103],"tryndamere":[1103,1113],"twistedfate":[1113,1120],"twitch":[1120,1124],"udyr":[1124,1130],"urgot":[1130,1138],"varus":[1138,1148],"vayne":[1148,1161],"veigar":[1161,1168],"velkoz":[1168,1179],"vex":[1179,1186],"vi":[1186,1192],"viego":[1192,1203],"viktor":[1203,1207],"vladimir":[1207,1216],"volibear":[1216,1223],"warwick":[1223,1230],"wukong":[1230,1237],"xayah":[1237,1242],"xerath":[1242,1247],"xinzhao":[1247,1257],"yasuo":[1257,1269],"yone":[1269,1281],"yorick":[1281,1293],"yunara":[1293,1308],"yuumi":[1308,1317],"zaahen":[1317,1326],"zac":[1326,1336],"zed":[1336,1349],"zeri":[1349,1356],"ziggs":[1356,1362],"zilean":[1362,1370],"zoe":[1370,1381],"zyra":[1381,1392]}
const extraClips={"Brand":["llWoHoPXJ3o",7,"Sala Profesional Games",2022],"Ezreal":["9cXr1iRdg1E",0,"Devprogamer",2020],"Yone":["EL-d6deIJZI",252,"Skill Capped Challenger LoL Guides",2020],"Zed":["x4H5nPB0AgQ",0,"Fiddlezahar",2020],"LeeSin":["-PjK4Gh02S8",0,"Heizman",2016],"Katarina":["BXnPovlincE",0,"Cocho",2021],"Darius":["cmICyT0nBE4",0,"Poradnik wideo",null],"Ashe":["qaNfPHnm6Ss",0,"Poradnik wideo",null],"Jinx":["6U-4OR9wcjs",0,"Poradnik wideo",null],"Lux":["9JZ24mBLy-A",0,"Poradnik wideo",null],"Yasuo":["BgnvbpeUPq0",0,"Poradnik wideo",null],"Riven":["Kcgt1Lacw2w",0,"Poradnik wideo",null]}
let movieIndex=0, stepTimer, pace=800, currentKey=-1, variant=0, comboReturn=0
function videos(c){
 const [start,end]=clipTimes[({MonkeyKing:'wukong',JarvanIV:'jarvan'})[c]||c.toLowerCase()]||[85,108]
 const main=c==='Locke'?['6Lzc2bXFrok',start,'3 Minute League of Legends',2026,end]:['PMq3eN-_WuE',start,'Skill Capped',2026,end]
 return [main,...(extraClips[c]?[extraClips[c]]:[])]
}
function stamp(t){return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
const filmLibrary={
Brand:['6h73T0sEjE8','Zikyra',[
[452,518,'E Q W','Ogłuszenie z bliska','Podpal cel przez E. Traf Q, zanim wróg schowa się za stworami, i postaw W pod ogłuszoną postacią.'],
[437,452,'W Q E','Trzy ładunki','Traf obszarem W, następnie ogłusz płonący cel przez Q. E uruchomi trzeci ładunek.'],
[572,596,'E Q W R','Pełne combo z R','Zacznij z zasięgu E. Po ogłuszeniu rzuć W i wykorzystaj R przy kilku celach.'],
[420,437,'W Q','Krótka wymiana','Poczekaj, aż W podpali wroga. Dopiero wtedy Q może go ogłuszyć.'],
[518,572,'Q Błysk E W','Zaskoczenie Błyskiem','Podejdź Błyskiem za lecącym Q. Nałóż E przed trafieniem pocisku.'],
[596,620,'R Q W E','Walka w grupie','Rozpocznij od R, gdy rywale stoją blisko siebie. Wykorzystaj podpalenie do ogłuszenia.']]],
Darius:['LqEVrYEw-hc','Noxian Soldier A',[
[87,108,'AA W Q','Krótka wymiana','Po pierwszym ataku wciśnij W i od razu wykonaj wzmocniony atak. Traf zewnętrzną częścią Q.'],
[108,153,'E AA W AA Q AA','Pięć ładunków','Przyciągnij przeciwnika, przeplataj ataki z W i Q. Policz ładunki krwawienia.'],
[153,195,'AA W Q AA E AA R','Dobijanie z R','Zachowaj przyciągnięcie na próbę ucieczki. R użyj po nałożeniu pięciu ładunków.'],
[195,220,'E Q','Pewniejsze Q','Po przyciągnięciu dopasuj dystans, by trafić ostrzem topora.']]],
Caitlyn:['6UaT_DTyO_s','GagoOP',[
[0,8,'E Q AA','Odskok i strzał'],[8,33,'W AA E Q AA R','Pełne combo'],[58,73,'E Q R','Dobijanie z daleka'],[73,96,'E W AA Q AA','Pułapka w odskoku'],[126,150,'Q Błysk E W AA AA','Wejście Błyskiem']]],
Jax:['mJnQULnKtWs','GagoOP',[
[0,20,'E Q AA W E AA','Doskok z unikiem'],[20,40,'AA Q AA W','Pogoń za strzelcem'],[40,57,'E AA W Q E AA','Wymiana w zwarciu'],[89,119,'E Q E AA W AA','Szybkie ogłuszenie'],[149,170,'E Błysk Q E AA W AA','Wejście z dystansu']]],
Jinx:['CT1IO7FGgLg','GagoOP',[
[0,37,'E AA W Q','Wymiana z pułapką'],[37,81,'E W AA','Zatrzymanie celu'],[81,94,'W E Q','Spowolnienie i pułapka'],[94,126,'AA W AA E Q','Dłuższa wymiana'],[154,180,'E AA W R AA','Szybka seria z R']]],
Yasuo:['V6TwCFiN-J0','GagoOP',[
[1,27,'E AA Q E','Wejście i odwrót'],[27,55,'Q Błysk','Zmiana pozycji'],[100,190,'Q3 E Q AA R AA','Tornado i doskok'],[190,257,'Q3 E Q Błysk AA R','Doskok z Błyskiem'],[257,306,'Q3 E Q R','Airblade']]],
Zed:['Oqw6EMcuTcw','Full Combo',[
[0,11,'W E Q AA','Wymiana z cieniem'],[11,26,'W R W Q E','Powrót do cienia'],[26,42,'R W E Q R AA W','Zmiana pozycji po R']]],
Akali:['aLij26sPeq8','Full Combo',[
[34,51,'Q W AA Q AA E E AA','Wymiana bez R'],[22,34,'R E W E Q R','Doskok i dobicie'],[94,106,'R AA Q E W E Q AA R','Wejście od R']]],
Lulu:['xDsVE7k2Aew','Zikyra',[[527,567,'E AA Q','Atak z Pix'],[567,584,'Q AA E','Krótka wymiana'],[584,602,'Błysk R','Podrzucenie w zwarciu']]],
Viktor:['F_wh9IAU1K8','Zikyra',[[460,492,'Q AA E','Wzmocniony atak'],[492,515,'R W Q AA E','Wejście od burzy'],[515,533,'W R Q AA E','Walka w strefie']]],
Sylas:['CsVz6tf2JKw','Zikyra',[[516,538,'W AA E','Leczenie i odwrót'],[538,559,'W AA E Q E AA','Pozorowana ucieczka'],[594,620,'E W AA E AA Q AA AA','Długa wymiana']]]
}
function comboOwner(){return comboReturn===4?mayhem.c:normal.c}
function returnPlanner(){let selected=comboHero;go(comboReturn);if(selected!==s.c)choose(-1,selected)}
function clipList(c){
 const [first,second,tip]=combos[c]
 let rows=(filmLibrary[c]?.[2]||[]).map(([t,end,seq,label,explain])=>({t,end,seq,label,explain:explain||tip,id:filmLibrary[c][0],author:filmLibrary[c][1]}))
 if(recordings[c]){
 const [id,t,end,author]=recordings[c]
 rows.unshift({id,t,end,author,seq:'',label:'Comba w grze · '+name(c),explain:'Nagranie pokazuje zagrania tej postaci. Poniżej możesz też wybrać osobne pokazy klawiszy.'})
 }
 for(let [i,seq] of [first,second].entries())if(!rows.some(r=>r.seq===seq))rows.push({seq,explain:tip,label:i?'Drugi wariant':'Podstawowe'})
 return rows
}
const playGlyph='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3L22 12 7 21Z"/></svg>'
let run=0, stepIndex=0, speed=1
function stopBeat(){clearTimeout(stepTimer);run++}
function showComboRows(){
 const c=comboHero
 $('#comboRows').innerHTML=clipList(c).map((r,i)=>`<button class="clipRow" aria-pressed="${i===variant}" onclick="selectClip(${i})"><span class="playDot">${playGlyph}</span><span class="clipInfo"><b>${r.label}</b><span class="keys">${(r.seq?r.seq.split(' '):[]).map(k=>'<kbd class="k'+k[0]+'">'+k+'</kbd>').join('')}</span></span><small>${r.id?r.end?'Film · '+stamp(r.end-r.t):'Cały film':'Pokaz kroków'}</small></button>`).join('')
}
function showPlayer(play){
 stopBeat();stepIndex=0
 let c=comboHero,r=clipList(c)[variant]
 $('#deck').innerHTML=`<div class="screen" style="background-image:linear-gradient(0deg,#060a13d9,transparent 55%),url(art/${c}.webp)"><button class="playFilm" aria-label="Odtwórz wybrane combo" onclick="selectClip(${variant})"><span>${playGlyph}</span></button><b>${r.seq?name(c)+" · ":""}${r.label}</b><span class="timecode">${r.id?r.end?stamp(r.end-r.t):'Cały film':'Krok po kroku'}</span></div><div class="guide"><div class="between"><b>${r.label}</b>${r.id?`<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${r.id}&t=${r.t}s">${r.author} · YouTube</a>`:'<small>Osobne ujęcia umiejętności · Riot Games</small>'}</div><div id="stepControls"></div><p>${r.explain}</p></div>`
 if(!play)return
 if(r.id){$('.screen').innerHTML=`<iframe title="Combo ${name(c)} ${r.seq}" src="https://www.youtube-nocookie.com/embed/${r.id}?autoplay=1&start=${r.t}${r.end?"&end="+r.end:""}&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}
 else playStep(0)
}
function selectClip(i){
 variant=i;showComboRows();showPlayer(true)
 let box=$('#deck').getBoundingClientRect()
 if(box.top<0||box.top>innerHeight*.45)$('#deck').scrollIntoView({block:'start'})
}
function playStep(n){
 stopBeat()
 const token=run,c=comboHero,r=clipList(c)[variant],steps=r.seq.split(' '),screen=$('.screen')
 if(n>=steps.length){showPlayer(false);return}
 stepIndex=n
 const key=steps[n],spell=skills[c][key[0]],label=key==='AA'?'Atak podstawowy':key==='Błysk'?'Błysk':spell?.[0]||key
 $('#stepControls').innerHTML=`<div class="stepButtons">${steps.map((k,i)=>`<button aria-label="Krok ${i+1} · ${k}" onclick="playStep(${i})"><kbd class="k${k[0]} ${i===n?'lit':''}">${k}</kbd></button>`).join('')}<select aria-label="Tempo filmu" onchange="speed=+this.value;if($('.screen video'))$('.screen video').playbackRate=speed">${[0.5,1,1.5,2].map(x=>'<option value="'+x+'" '+(x===speed?'selected':'')+'>'+x+'×</option>').join('')}</select></div><div class="between"><small>Krok ${n+1}/${steps.length} · ${label}</small><button class="mint" onclick="${n+1===steps.length?'selectClip(variant)':'playStep('+(n+1)+')'}">${n+1===steps.length?'Powtórz':'Następny krok'}</button></div>`
 function advance(){if(run===token)playStep(n+1)}
 if(!spell?.[1]){
 screen.innerHTML='<div class="aaCue"><strong>'+key+'</strong>'+label+'</div>'
 stepTimer=setTimeout(advance,1300/speed);return
 }
 let src='https://d28xe8vt774jo5.cloudfront.net/'+spell[1]
 screen.innerHTML='<video controls muted autoplay playsinline preload="auto" aria-label="'+label+'"></video>'
 const v=screen.querySelector('video')
 v.muted=true;v.playbackRate=speed;v.onended=advance
 v.onerror=()=>{if(token!==run)return;if(!v.dataset.retry){v.dataset.retry='1';v.src=src.replace('.webm','.mp4');return}
 screen.innerHTML='<div class="aaCue">Nie udało się odtworzyć ujęcia.<a target="_blank" rel="noopener" href="'+src+'">Otwórz film Riot</a></div>'}
 v.src=src;v.play().catch(()=>{})
}
function comboPage(){
 stopBeat();variant=0;comboHero=comboHero||comboOwner()
 document.body.style.setProperty('--art','url(art/'+comboHero+'.webp)')
 const c=comboHero, [id,t,author]=videos(c)[0]
 main.innerHTML=`<div class="heading between"><h1>Comba i nagrania</h1><button class="btn" onclick="comboHero=comboOwner();comboFilter='';comboPage()">Moja postać</button></div><div class="grid comboGrid libraryGrid"><div class="stack"><section class="movie"><div class="between movieHeader"><h2>${name(c)}</h2><button class="mint" onclick="returnPlanner()">${c===comboOwner()?'Wróć do planera':'Wybierz w planerze'}</button></div><div id="deck"></div><div class="comboTray"><div class="between"><h2>Wybierz combo</h2><small>AA = zwykły atak</small></div><div id="comboRows"></div><small>Film pokazuje zagrania w grze. Pokaz kroków łączy osobne ujęcia Riot, a ataki podstawowe oznacza jako AA. Starsze nagrania mogą różnić się od bieżącego patcha.</small></div></section><a class="otherClip" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${id}&t=${t}s">Dodatkowy poradnik · ${author}</a></div><section class="pickFilm"><h2>Wybierz postać</h2><input class="field" placeholder="Szukaj bohatera…" aria-label="Szukaj bohatera" oninput="comboFilter=this.value;comboList()"><div class="mini"></div></section></div>`
 $('.field').value=comboFilter;comboList();showComboRows();showPlayer(false)
}
function comboList(){$('.mini').innerHTML=Object.keys(C).filter(c=>match(c,comboFilter)).map(c=>`<button onclick="comboHero='${c}';comboPage();window.scrollTo(0,0)" class="${c===comboHero?'active':''}">${img(c)}${name(c)}</button>`).join('')||'<small>Brak wyników</small>'}
