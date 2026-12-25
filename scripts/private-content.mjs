import { readFile, writeFile } from 'node:fs/promises';
import { createDecipheriv, createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
const rawKey=process.env.POLYGLOTTE_OVERLAY_KEY_V2;
if(!rawKey){console.log('Polyglotte: no private content configured; keeping base modules.');process.exit(0);}
const here=new URL('.',import.meta.url);
const key=Buffer.from(rawKey,'base64');assert.equal(key.length,32,'Invalid private overlay key');
const envelope=JSON.parse(await readFile(new URL('polyglotte-private-overlay.enc',here),'utf8'));assert.equal(envelope.version,2);
const decipher=createDecipheriv('aes-256-gcm',key,Buffer.from(envelope.nonce,'base64'));
decipher.setAAD(Buffer.from('Polyglotte private overlay v2'));decipher.setAuthTag(Buffer.from(envelope.tag,'base64'));
const gz=Buffer.concat([decipher.update(Buffer.from(envelope.data,'base64')),decipher.final()]);
const payload=JSON.parse(gunzipSync(gz));assert.equal(payload.version,2);
const files=Object.entries(payload.modules);assert.equal(files.length,7);
const output=[];
for(const [file,spec] of files){
 assert(/^[a-z-]+$/.test(file)&&/^[A-Za-z][A-Za-z0-9]+$/.test(spec.exportName),'Invalid private overlay module');
 const url=new URL('../src/'+file+'.js',here);
 const raw=await readFile(url);
 const sha=createHash('sha1').update(Buffer.from('blob '+raw.length+'\0')).update(raw).digest('hex');
 assert.equal(sha,spec.sha,'Source changed since private overlay was prepared: '+file);
 const source=(await import(url.href))[spec.exportName];
 assert(Array.isArray(source));assert.equal(source.length,spec.lessonCount);
 const seen=new Set();
 const next=source.map(item=>{
   const patch=spec.changes[item.id];if(!patch)return item;
   assert(!seen.has(item.id));seen.add(item.id);
   assert(Object.keys(patch).every(k=>k!=='id'&&k!=='sourceLessonNumber'),'Immutable field in private overlay');
   const row={...item,...patch};
   assert(Array.isArray(row.dialogue),'Missing dialogue after private overlay');
   return row;
 });
 assert.equal(seen.size,Object.keys(spec.changes).length,'Private overlay IDs not found');
 const append=spec.append||[];
 assert(Array.isArray(append),'Invalid appended method entries');
 const ids=new Set(next.map(x=>x.id));
 for(const item of append){
   assert(item&&typeof item.id==='string'&&!ids.has(item.id),'Duplicate appended lesson: '+item?.id);
   assert(Number.isInteger(item.sourceLessonNumber)&&item.sourceLessonNumber>0&&typeof item.title==='string','Invalid appended method');
   assert(Array.isArray(item.dialogue)&&Array.isArray(item.exercises),'Invalid appended lesson sections');
   ids.add(item.id);next.push(item);
 }
 output.push('export const '+spec.exportName+' = '+JSON.stringify(next)+';');
 const lines=next.filter(x=>!x.isReview).reduce((n,x)=>n+(x.dialogue?.length||0),0);
 console.log('Polyglotte: '+file+' updated '+seen.size+' entries; '+lines+' dialogue rows.');
}
const allowedExtras=['xhosaSupplementaryLessons','shonaSupplementaryLessons','zuluSupplementaryLessons','hausaCourse','farsiCourse'];
const extra=payload.extraExports||{};
for(const name of allowedExtras){
 const value=extra[name]??(name.endsWith('Lessons')?[]:{});
 assert(typeof value==='object'&&value!==null,'Invalid new language data');
 if(name.endsWith('Lessons')){
   assert(Array.isArray(value));
   const ids=new Set();
   for(const lesson of value){assert(typeof lesson.id==='string'&&!ids.has(lesson.id),'Invalid new lesson ID');ids.add(lesson.id);assert(Array.isArray(lesson.dialogue)&&Array.isArray(lesson.exercises),'Missing method sections');}
 }
 output.push('export const '+name+' = '+JSON.stringify(value)+';');
 if(name.endsWith('Lessons'))console.log('Polyglotte: '+name+' '+value.length+' source lessons.');
 else console.log('Polyglotte: '+name+' '+Object.values(value).reduce((n,l)=>n+Object.keys(l).length,0)+' original lessons.');
}
assert(Object.keys(extra).every(k=>allowedExtras.includes(k)),'Unexpected extra language export');
await writeFile(new URL('../src/private-methods.js',here),output.join('\n')+'\n');
console.log('Polyglotte: authenticated private content and added languages applied.');
