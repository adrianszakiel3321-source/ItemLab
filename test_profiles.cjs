const fs=require('fs'),vm=require('vm')
const root={};const dummy=()=>({children:[{},{classList:{remove(){}}}],style:{setProperty(){}},classList:{toggle(){},remove(){}},innerHTML:'',querySelector:()=>dummy(),focus(){},scrollIntoView(){}})
const env={location:{hostname:'',hash:'',href:'file:///C:/Test/web/index.html'},history:{replaceState(){}},window:{scrollTo(){}},document:{body:dummy(),querySelector:q=>root[q]||=dummy()},console,clearTimeout,setTimeout}
vm.createContext(env)
const run=code=>vm.runInContext(code,env)
for(const [,file] of fs.readFileSync('web/index.html','utf8').matchAll(/script src="([^"]+)/g))run(fs.readFileSync('web/'+file,'utf8'))

setImmediate(()=>{
 run(`
 for(let g=0;g<6;g++){
   changePref(g,1);loadDemo()
   for(let m=0;m<3;m++){
      changePref(g,m)
      if(!main.innerHTML.includes('goalButtons'))throw Error('missing picker')
      if(g===1)console.log(focusLabels[g][m],s.offers.map(i=>focusScore(i,m).score))
      if(priority!==g||scenario!==m)throw Error('reset')
   }
   for(let c of Object.keys(C)){
     s.c=c
     for(let i=0;i<A.length;i++)for(let m=0;m<3;m++){
        const r=focusScore(i,m)
        if(!Number.isFinite(r.score)||r.score<0||r.score>99||!r.tier)throw Error(c+i)
     }
   }
 }
 changePref(2,0);go(0);go(4);chaosView(1);chaosView(0);chaosView(2)
 if(priority!==2||scenario!==0)throw Error('navigation')
 reading=true;reportNow={me:{lv:10,kda:[5,1,7]},ad:79,ap:180,gold:299,foes:[{c:'Ornn',ids:[2504,3075],lv:11,kda:[0,1,3]}]}
 s.c='Brand';s.items=[6653,3020];s.en=['Ornn',null,null,null,null];s.f=[];s.danger='';s.taken=[]
 render()
 if(!main.innerHTML.includes('Ornn')||!main.innerHTML.includes('Panc.')||!main.innerHTML.includes('MR')||plan().path[0]!==3135)throw Error('resists')
 console.log('173 x 235 x 18 + live report OK')
 `)
})
