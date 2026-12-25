// Baut aus src/index.html die Web-App in public/: node build.js
const fs=require('fs'),path=require('path'),OUT=path.join(__dirname,'public')+'/';
const h=fs.readFileSync(path.join(__dirname,'src/index.html'),'utf8'),sw=OUT+'sw.js',s=fs.readFileSync(sw,'utf8').replace(/(?<=V=')tschau-sepp-[0-9a-f]+/,'tschau-sepp-0');
fs.writeFileSync(OUT+'index.html',h);
// Cache-Nummer aus dem Inhalt ableiten, damit installierte Apps neue Versionen laden
const c=require('crypto').createHash('sha1');[h,s,fs.readFileSync(OUT+'manifest.webmanifest'),fs.readFileSync(OUT+'icon-180.png')].forEach(x=>c.update(x));
const v=c.digest('hex').slice(0,8);fs.writeFileSync(sw,s.replace('tschau-sepp-0','tschau-sepp-'+v));
console.log('Version',v);
