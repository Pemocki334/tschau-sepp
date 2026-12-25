const fs=require('fs');const h=fs.readFileSync(require('path').join(__dirname,'../src/index.html'),'utf8');
const src=h.split('/*ENGINE*/')[1].split('/*END*/')[0];
const {E,rk,su,enc,dec,F}=new Function(src+';return{E,rk,su,enc,dec,F}')();
let rounds=0,maxT=0,maxH=0,wins=[0,0],stuck=0,avg=0;
const pickR=()=>{const r={};for(const[k,o]of F)r[k]=o[Math.random()*o.length|0];return r};
for(let g=0;g<20000;g++){const r=pickR();const c=enc(r),d=dec(c);if(JSON.stringify(F.map(([k])=>d[k]))!==JSON.stringify(F.map(([k])=>r[k])))throw Error('code '+c);
 const n=2+(g%3),S={n,r,turn:g%n};E.deal(S);for(let p=0;p<n;p++)E.draw(S,p,r.start);E.open(S);let t=0;
 const lv=p=>p===0?1:0;
 while(S.over<0&&t<3000){t++;const p=S.turn;
  const adv=()=>{S.again=0;E.step(S);if(S.skip){S.skip=0;E.step(S)}};
  if(S.pend&&!E.can(S,p).length){E.draw(S,p,S.pend);S.pend=0;if(!r.after){adv();continue}}
  let c=E.pick(S,p);if(c==null){const[x]=E.draw(S,p,1);if(x!=null&&r.pd&&E.legal(S,x))c=x;else{adv();continue}}
  if(!E.legal(S,c))throw Error('illegal');
  E.play(S,p,c,rk(c)===11&&S.hands[p].length>1?E.best(S,p,c):undefined);
  if(S.hands[p].length<2&&Math.random()<.15)E.draw(S,p,S.hands[p].length?r.pt:r.ps);
  const all=[...S.hands.flat(),...S.deck,...S.pile];if(all.length!==36||new Set(all).size!==36)throw Error('cards lost');
  maxH=Math.max(maxH,...S.hands.map(x=>x.length));
  if(!S.hands[p].length){S.over=p;break}if(!S.again)adv()}
 if(S.over<0)stuck++;else{rounds++;avg+=t;if(n===2)wins[S.over]++}maxT=Math.max(maxT,t)}
console.log({rounds,stuck,maxT,avg:avg/rounds,maxH,strongVsEasy:wins});
console.log('bad codes',dec('TSXXXX'),dec('foo'),dec(''));
