// Baut aus src/index.html die Web-App in public/: node build.js
const fs=require('fs'),path=require('path');
const SRC=path.join(__dirname,'src/index.html'),OUT=path.join(__dirname,'public')+'/';
let h=fs.readFileSync(SRC,'utf8');const rep=(a,b)=>{const n=h.replace(a,()=>b);if(n===h)throw Error(a);h=n};
rep('<title>Tschau Sepp Prototyp</title>','<title>Tschau Sepp</title>');rep(/<meta name="claude:search"[^>]*>/,'<meta name="description" content="Tschau Sepp mit Jasskarten gegen Vreni, Köbi und Nina.">\n<meta name="robots" content="noindex">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icon-180.png">\n<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Tschau Sepp">\n<meta name="apple-mobile-web-app-status-bar-style" content="default">\n<meta name="theme-color" content="#e3b16b" media="(prefers-color-scheme:light)">\n<meta name="theme-color" content="#5d3b20" media="(prefers-color-scheme:dark)">');
rep('initial-scale=1">','initial-scale=1,viewport-fit=cover">');rep('<link rel="stylesheet" href="https://fonts','<link rel="stylesheet" crossorigin href="https://fonts');
rep('padding:6px max(10px,env(safe-area-inset-right)) 6px','padding:max(6px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) 6px');
rep('.dock{border-top','#mid,#opps,.bar{padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}.dock{border-top');
rep('/*ENDE*/',"if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));\n/*ENDE*/");
fs.writeFileSync(OUT+'index.html',h);
// Cache-Nummer aus dem Inhalt ableiten, damit installierte Apps neue Versionen laden
const v=require('crypto').createHash('sha1').update(h).digest('hex').slice(0,8),sw=OUT+'sw.js';
fs.writeFileSync(sw,fs.readFileSync(sw,'utf8').replace(/tschau-sepp-(?!schriften)[0-9a-f]+/,'tschau-sepp-'+v));
console.log('Version',v);
