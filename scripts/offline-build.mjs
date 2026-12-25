import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
async function walk(dir, prefix='') {
 const out=[];
 for(const e of await readdir(dir,{withFileTypes:true})) {
 const path=prefix+'/'+e.name;
 if(e.isDirectory()) out.push(...await walk(dir+'/'+e.name,path));
 else if(!['/sw.js','/offline-assets.json','/actualiser.html'].includes(path)&&!path.endsWith('.map')) out.push(path);
 } return out;
}
const assets=(await walk('dist')).sort();
const hash=createHash('sha256');let bytes=0;const hashes={};
for(const path of assets){const b=await readFile('dist'+path);hash.update(path).update(b);bytes+=b.length;hashes[path]=createHash('sha256').update(b).digest('hex');}
const version=hash.digest('hex').slice(0,16);
const html=await readFile('dist/index.html','utf8');
const tagged=html.replace('</head>','<meta name="polyglotte-release" content="'+version+'"></head>');
await writeFile('dist/index.html',tagged);bytes+=Buffer.byteLength(tagged)-Buffer.byteLength(html);hashes['/index.html']=createHash('sha256').update(tagged).digest('hex');
const sw=await readFile('dist/sw.js','utf8');
await writeFile('dist/sw.js', 'const BUILD='+JSON.stringify({version,assets,hashes,bytes})+';\n'+sw);
await writeFile('dist/offline-assets.json',JSON.stringify({version,assets,hashes,bytes}));
