// Statische Pruefung gegen Safari 12.1
const fs=require('fs'),acorn=require('acorn');
for(const f of process.argv.slice(2)){const h=fs.readFileSync(f,'utf8'),bad=[];
 const js=f.endsWith('.js')?[h]:[...h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 for(const j of js){const t=acorn.parse(j,{ecmaVersion:2019,sourceType:'script'});if(!f.endsWith('.js'))for(const n of t.body)if(/Variable|Class|Function/.test(n.type))bad.push('globaler Name: '+j.slice(n.start,n.start+40));
  for(const x of['ResizeObserver','replaceAll','matchAll','pointer(down|up|move)','setPointerCapture','showModal','globalThis','structuredClone','allSettled','fromEntries\\(','\\.at\\(\\d','findLast','replaceChildren','queueMicrotask','requestIdleCallback','\\.any\\(','BigInt','IntersectionObserver','isIntersecting','trimStart'])if(new RegExp(x).test(j))bad.push('JS: '+x)}
 if(!f.endsWith('.js')){const css=[...h.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]).join('\n');
  for(const x of['clamp\\(','[;{ ]inset','light-dark','[;{ ]translate:','[;{ ]rotate:','[;{ ]scale:','aspect-ratio',':is\\(',':where\\(',':has\\(','(padding|margin|inset)-(block|inline)','accent-color','rgb\\(','color-mix','overflow(-[xy])?:clip','dvh|svh','@layer','@container','backface','preserve-3d','place-content','::backdrop','min\\(','[^x]max\\((?!\\d+px,env)'])if(new RegExp(x).test(css.replace(/minmax\(/g,'mm(')))bad.push('CSS: '+x+' -> '+(new RegExp('.{0,40}'+x+'.{0,30}').exec(css.replace(/minmax\(/g,'mm('))||[''])[0]);
  for(const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g))if(/display:flex/.test(m[2])&&/[;{ ]gap:|^gap:/.test(m[2]))bad.push('flex gap: '+m[1].trim())}
 console.log(f.split('/').pop(),bad.length?bad:'ok')}
