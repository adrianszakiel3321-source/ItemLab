const styles={}
function setupProfiles(){
 function set(champs,ids,tip){
 for(const c of champs.split(' ')){
 const items=ids.split(' ').map(Number)
 styles[c]={items,tip}
 }}
 set('Brand Zyra Morgana Malzahar','6653 3116 2503','Ciągłe trafienia podtrzymują podpalenie. Spowolnienie pomaga utrzymać wroga w strefie obrażeń.')
 set('Swain','3116 6653 3157','Spowolnienie pomaga utrzymać przeciwników w zasięgu R. Staza daje czas na przetrwanie ich odpowiedzi.')
 set('Lillia Singed Rumble','6653 4633 3157','Podpalenie wykorzystuje obrażenia obszarowe, a dłuższa walka sprzyja narastającym obrażeniom.')
 set('Karthus AurelionSol Hwei','2503 6653 3116','Mana pozwala dłużej kontrolować przestrzeń i ponawiać obrażenia obszarowe.')
 set('Anivia Cassiopeia Ryze','6657 3003 3089','Kup Łzę wcześnie. Zapasy many ułatwią wielokrotne rzucanie czarów w długiej walce.')
 set('Fiddlesticks','3152 3157 6653','Doskok poprawia pozycję po wejściu z R. Staza chroni w środku drużyny wroga.')
 set('Teemo','3115 6653 3118','Ataki korzystają z prędkości i AP. Grzyby rozprowadzają podpalenie.')
 set('Ahri Annie Vex Lissandra','3118 4645 3089','Częstsza dostępność R daje więcej okazji do rozpoczęcia walki i dobicia celu.')
 set('Lux Xerath Velkoz Zoe Mel','6655 4628 3089','Zacznij od many i obrażeń krótkiej serii. Walcz z dystansu, by wykorzystać kolejne trafienia.')
 set('Veigar Syndra Orianna Viktor Taliyah','6655 4645 3089','Mana wspiera czyszczenie fali. Późniejsze AP wzmacnia całą serię zaklęć.')
 set('Leblanc Aurora Neeko','6655 4645 3157','Zyskujesz moc krótkiej wymiany i stazę na moment, gdy po wejściu znajdziesz się w zasięgu rywali.')
 set('Ziggs Heimerdinger','2503 6653 3089','Regularnie trafiaj wrogów w strefie walki, aby odświeżać podpalenie.')
 set('TwistedFate','6657 3100 3094','Przygotuj złotą kartę, a potem wykorzystaj wzmocniony atak i dodatkowy zasięg.')
 set('Azir Kayle','3115 3089 3157','Szybkość ataku i AP wspierają serię ataków. Ustaw się tak, by móc bić bez przerwy.')
 set('Diana Gwen','3115 4633 3157','Przeplataj umiejętności atakami. Szybkość ataku pomaga regularnie aktywować pasywkę.')
 set('Mordekaiser','3116 4633 6653','Spowolnienie pasywką ułatwia utrzymanie przeciwnika w zasięgu.')
 set('Katarina','3115 4645 3157','Sztylety wykorzystują efekty przy trafieniu. Staza daje czas na kolejny reset.')
 set('Ekko Fizz Nidalee Elise','3100 4645 3157','Wykorzystaj wzmocniony atak tuż po zaklęciu, gdy doskakujesz do celu.')
 set('Sylas Gragas','3152 3100 3157','Skróć dystans aktywnym przedmiotem, potem wplataj ataki po czarach.')
 set('Akali Kennen Locke','3152 4645 3157','Doskok pomaga wejść w zasięg serii. Staza przydaje się po wejściu między kilku rywali.')
 set('Evelynn','3100 3089 4645','Zacznij od wzmocnienia E i obrażeń pojedynczego wejścia z ukrycia.')
 set('Vladimir','4629 3089 3157','Mobilność pomaga utrzymać dystans do kolejnego Q. AP zwiększa siłę serii.')
 set('Kassadin','6657 3003 3089','Wczesna Łza i mana pomagają opłacić rosnący koszt kolejnych R.')
 set('Shyvana','3115 4645 3089','Wariant AP łączy ataki budujące furię z mocnym E w formie smoka.')
 set('Ashe Yunara Jinx Twitch','6672 3085 3031','Prędkość ataku i dodatkowe pociski wykorzystasz przeciw zgrupowanym wrogom.')
 set('Jhin Caitlyn','6676 3031 3094','Wzmocnij pojedyncze trafienia krytyczne. Dodatkowy zasięg ułatwi oddanie ważnego strzału.')
 set('Aphelios Draven MissFortune Samira Nilah','6676 3031 3072','Buduj AD i trafienia krytyczne pod mocną serię. Kradzież życia pomaga wrócić do walki.')
 set('Lucian Sivir Xayah Smolder','3508 6675 3031','Atakuj między czarami, aby odzyskiwać manę i częściej używać podstawowych umiejętności.')
 set('Tristana Zeri','3032 6675 3031','Długie serie ataków przyspieszają powrót podstawowych umiejętności.')
 set('Quinn Kindred','6672 3031 3094','Wykorzystaj mobilność do kolejnych ataków na ten sam cel.')
 set('Graves','3142 6676 3031','Szybciej podejdź pod krótki zasięg strzelby i oddaj mocną serię.')
 set('Senna','3094 3031 3036','Zasięg pomaga zbierać dusze krótką wymianą i atakować zza sojuszników.')
 set('Ezreal Corki','3078 3004 3161','Kup Łzę wcześnie. Przeplataj zaklęcia trafieniami Czaroostrza, żeby wykorzystać dodatkowe obrażenia.')
 set('Kaisa','6672 3124 3115','Atakuj ten sam cel, aby kumulować plazmę. Sprawdź progi ewolucji przed zakupem składników.')
 set('KogMaw Varus Kalista Vayne','3153 3124 3091','Częste trafienia wykorzystują efekty przy ataku. Najpierw bij najbliższy bezpieczny cel.')
 set('MasterYi Belveth','3153 3124 6333','Serie ataków wykorzystują efekty przy trafieniu. Ochrona fizyczna pomaga przetrwać w zwarciu.')
 set('Akshan','6672 3153 3124','Podwójne strzały pozwalają regularnie aktywować efekty przy trafieniu.')
 set('Yasuo Yone','3153 6673 3031','Szybkość ataku skraca odnowienie Q. Potem wykorzystaj premię do szansy na krytyk.')
 set('Zed Talon Qiyana','6692 6696 6694','Wykorzystaj krótką serię na jednym celu, a potem szukaj okazji do ponownego użycia R.')
 set('Khazix Rengar Naafiri Shaco','3142 6698 3814','Wariant AD pod szybkie wejście na odizolowany cel i ochronę przed pierwszym czarem.')
 set('Pyke','3179 3142 3814','Usuwaj wizję przed próbą złapania celu i korzystaj z mobilności między alejami.')
 set('Darius Garen Sett','6631 3053 3742','Spowolnij wroga po podejściu, aby pozostać w zwarciu i dokończyć serię.')
 set('Illaoi Urgot Yorick','3071 3053 3065','Kolejne źródła obrażeń fizycznych obniżają pancerz. Zdrowie pomaga przetrwać długą walkę.')
 set('Aatrox Riven Ambessa Renekton Kled LeeSin Pantheon Zaahen','6692 6610 6333','Szybkie trafienia uruchamiają tarczę. W walce z kilkoma celami zmieniaj przeciwnika dla wzmocnionego ataku.')
 set('Briar Viego Warwick Irelia Trundle','3153 3053 6333','Wykorzystaj ataki na cel z dużą pulą zdrowia i osłoń się przed kontrą po wejściu.')
 set('Camille Fiora','3078 3074 6333','Wzmocnij Q po aktywacji Czaroostrza. Hydra przyspiesza czyszczenie bocznej alei.')
 set('Jax Nasus MonkeyKing Volibear Gnar','3078 6610 3053','Wplataj ataki po czarach. Czaroostrze pozwala powtarzać mocne krótkie wymiany.')
 set('Gangplank','3078 6676 3031','Q i beczki wykorzystują Czaroostrze. Trafienia krytyczne wzmacniają późniejsze wybuchy.')
 set('Hecarim Kayn Vi JarvanIV XinZhao RekSai','6610 3071 3053','Po wejściu zaatakuj pierwszy cel. Kolejne trafienia obniżają jego pancerz dla drużyny.')
 set('Jayce','6692 3004 6694','Wcześnie kup Łzę i nękaj wroga wzmocnionym Q przed wejściem w zwarcie.')
 set('Nocturne Olaf','6631 3073 3053','Spowolnij cel po wejściu, by wydłużyć kontakt podczas działania R.')
 set('Tryndamere','3074 6675 3031','Wyczyść falę i atakuj, by szybciej odzyskać doskok.')
 set('DrMundo Sion Chogath TahmKench Shen','3084 3083 3065','Zbieraj ładunki, gdy możesz bezpiecznie uderzyć w zwarciu. Skalujesz się ze zdrowiem.')
 set('Rammus Malphite','3075 3110 6665','Pancerz wzmacnia twój zestaw przeciw atakom fizycznym. Przy przewadze magii zmień priorytet.')
 set('Zac Maokai Nunu Udyr Amumu','3068 3065 6665','Aura zadaje obrażenia w zwarciu. Uzupełnij odporności, by wytrzymać do kolejnej kontroli.')
 set('Ornn Sejuani KSante Skarner Poppy Galio','3068 6665 2504','Zacznij od czyszczenia fal w zwarciu, potem zwiększ obie odporności na dłuższe starcia.')
 set('Leona Nautilus Rell Alistar Blitzcrank Rakan','3190 3050 3109','Wejdź z kontrolą i użyj tarczy, gdy reszta drużyny podąża za tobą.')
 set('Thresh Braum Bard Taric','3190 3109 3107','Chroń główne źródło obrażeń i osłoń drużynę przed serią obszarową.')
 set('Lulu Milio Yuumi Ivern','3504 6617 3222','Wzmacniaj sojusznika, który często atakuje. Kolejne tarcze pomagają chronić całą grupę.')
 set('Nami Sona Seraphine Karma','6620 6617 3107','Przeplataj trafienia wrogów z leczeniem lub osłanianiem sojuszników.')
 set('Soraka Janna','6617 3107 6621','Wzmocnij leczenie i tarcze w długich starciach kilku sojuszników.')
 set('Renata Zilean','2065 3190 3107','Przyspieszenie pozwala drużynie wejść lub wycofać się po uratowaniu sojusznika.')
}
setupProfiles()
function profile(c){
 let g=group(c),p=styles[c]
 if(page!==4&&s.role!==4&&g==='guard')return {items:base.tank.slice(0,3),tip:'W solowej alei korzystaj z aury do czyszczenia fal i dopasuj odporności do wrogów.'}
 if(page!==4&&s.role===4&&g==='tank')return {items:base.guard.slice(0,3),tip:'Przy budżecie wsparcia zacznij od ochrony sojuszników. Osłaniaj ich podczas wejścia wroga.'}
 if(page!==4&&s.role===4&&inList(c,'Lux Morgana Karma Seraphine'))return {items:[4005,3107,3157],tip:'Kontrola oznacza przeciwnika dla sojusznika. Wykorzystaj tańsze zakupy przy budżecie wsparcia.'}
 if(page!==4&&s.role!==4&&inList(c,'Karma Seraphine'))return {items:[2503,3003,3089],tip:'Mana i moc umiejętności pozwalają regularnie czyścić fale zaklęciami.'}
 if(page===4&&c==='Pyke')return {items:[3142,3814,6694],tip:'Na moście postaw na mobilność i tarczę zaklęć przed złapaniem celu.'}
 return p
}
function corePanel(){
 const p=profile(s.c)
 return `<section class="core"><div class="between"><h2>${icon('gem')}Podstawa buildu · ${name(s.c)}</h2></div><div class="trio">${p.items.map(k=>`<button onclick="detail(${k})">${img(k)}<span>${s.items.includes(k)?'✓ ':''}${name(k)}</span></button>`).join('')}</div><p>${p.tip}</p><small>To punkt wyjścia. Kolejność powyżej uwzględnia rywali i ekwipunek.</small></section>`
}
function linkBuild(){
 const g=group(s.c),first=profile(s.c).items[0]
 if(g==='burn')return [[61,51],6653,'Regularne trafienia podtrzymują podpalenia. Wrażliwość pozwala obrażeniom w czasie trafiać krytycznie.']
 if(g==='heal')return [[224,212],6617,'Często lecz lub osłaniaj grupę. Pomagasz w ten sposób zwiększyć odporności celu i wykorzystać krytyczne leczenie.']
 if(inList(g,'tank guard'))return [[49,47],3084,'Zbieraj ładunki zdrowia w zwarciu. Mocne Ciosy zamieniają dodatkowe zdrowie w obrażenia ataków.']
 if(inList(g,'hit nash'))return [[110,41],g==='nash'?3115:3153,'Dodatkowy pocisk przenosi efekty przy trafieniu. Im częściej atakujesz, tym więcej okazji do ich użycia.']
 if(inList(g,'adc wind')&&s.c!=='Jhin')return [[26,79],3031,'Krytyki wzmacniają tempo kolejnych ataków. Ostrze dokłada do nich obrażenia.']
 if(s.c==='Jhin')return [[26,44],3031,'Większy zasięg ułatwia oddanie czwartego strzału, który zawsze trafia krytycznie.']
 if(g==='ez'||first===3078||first===3100)return [[133,3],first,'Skróć przerwy między czarami i wplataj ataki po zaklęciach, gdy Czaroostrze jest gotowe.']
 if(inList(g,'mage apfight'))return [[0,3],3089,'Częściej rzucaj zaklęcia. Dodatkowe AP zwiększa ich obrażenia, a Rękawica umożliwia trafienia krytyczne.']
 return [[3,24],first,'Wplataj ataki w serię zaklęć. Mistyczny Cios pomaga szybciej odzyskać podstawowe umiejętności. '+profile(s.c).tip]
}
function linkPanel(){
 const [ids,k,why]=linkBuild(),has=i=>s.taken.includes(i)
 const row=ids=>ids.map(i=>`<button class="${has(i)?'matched':''}" onclick="augDetails(${i})">${augIcon(i)}<span>${has(i)?'✓ ':''}${A[i][0]}</span></button>`).join('<i>+</i>')
 const matches=(synergy[s.c]||[]).filter(([a,t])=>a.length>1&&t==='pair').sort(([a],[b])=>b.filter(has).length-a.filter(has).length)
 return `<section class="core links"><div class="between"><h2>${icon('spark')}Synergie · ${name(s.c)}</h2><small>${ids.filter(has).length}/2 ulepszeń</small></div><div class="trio">${row(ids)}<i>+</i><button onclick="detail(${k})">${img(k)}<span>${s.items.includes(k)?'✓ ':''}${name(k)}</span></button></div><p>${why}</p>${!s.items.includes(k)&&conflict(k,s.items)?'<small>Przedmiot koliduje z ekwipunkiem. Sprawdź zamienniki w planerze.</small>':''}${matches.length?`<details><summary>Inne zestawy z ARAM Mayhem</summary>${matches.map(([a])=>'<div class="trio">'+row(a)+'</div>').join('')}</details>`:''}<button class="mint" onclick="chaosView(1)">Zobacz build na moście →</button></section>`
}
function relatedGear(i){
 const [pair,k,why]=linkBuild()
 const gear=pair.includes(i)?[k]:i===133&&inList(group(s.c),'mage burn nash apfight')?[3100]:augItems[i]||[]
 const ids=gear.filter(x=>I[x])
 return ids.length?`<h3>Pasujące przedmioty</h3><div class="trio">${ids.map(x=>`<button onclick="detail(${x})">${img(x)}${name(x)}</button>`).join('')}</div><p class="copy">${pair.includes(i)?why:A[i][5]}</p>`:''
}
