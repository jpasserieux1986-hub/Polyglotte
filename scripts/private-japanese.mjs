import { readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const packed = process.env.POLYGLOTTE_JAPANESE_PRIVATE_GZ;
if (!packed) {
  console.log('Polyglotte: no private Japanese overlay configured; leaving source unchanged.');
  process.exit(0);
}
const path = fileURLToPath(new URL('../src/japanese-supplementary.js', import.meta.url));
const raw = await readFile(path);
const blob = createHash('sha1').update(Buffer.from('blob '+raw.length+'\0')).update(raw).digest('hex');
assert.equal(blob, '453b835a45afc4e11bf94d474ff8ddf312f18e3c',
  'Private Japanese source changed; rebase the private overlay before building.');
const { japaneseSupplementaryLessons: source } = await import(new URL('../src/japanese-supplementary.js', import.meta.url));
const changes = JSON.parse(gunzipSync(Buffer.from(packed, 'base64')).toString('utf8'));
const allowed = new Set(['sourceNotes','sourceInlineRefs','sourceRefs','sourceTitleRefs','notesStatus','rowNumbers','missingSourcePages','missingAnchorNumbers','dialogueIssue','dialogue']);
assert.equal(Object.keys(changes).length, 39);
let count = 0;
const result = source.map(item=>{
  const update = changes[item.id];
  if (!update) return item;
  assert(!item.isReview && Object.keys(update).every(k=>allowed.has(k)), 'Unexpected private overlay fields.');
  const next={...item,...update};
  assert.equal(next.id,item.id);
  assert(next.sourceNotes.length>0);
  assert.equal(next.sourceInlineRefs.length,next.dialogue.length);
  const seen=new Set(next.sourceTitleRefs||[]);
  next.sourceInlineRefs.forEach((anchors,i)=>{
    let offset=0;
    for(const [anchor,refs] of anchors){
      const start=next.dialogue[i][1].indexOf(anchor,offset);
      assert(start>=0,'Private Japanese reference could not be located: '+item.id);
      offset=start+anchor.length;
      refs.forEach(n=>seen.add(n));
    }
  });
  (next.missingAnchorNumbers||[]).forEach(n=>seen.add(n));
  assert.deepEqual([...seen].sort((a,b)=>a-b),next.sourceNotes.map(n=>n.number));
  count++;
  return next;
});
assert.equal(count,39);
assert.equal(result.filter(x=>!x.isReview && x.sourceNotes?.length).length,44);
assert.equal(result.filter(x=>x.isReview).length,7);
await writeFile(path,'export const japaneseSupplementaryLessons = '+JSON.stringify(result,null,2)+';\n');
console.log('Polyglotte: private Japanese overlay applied (39 lessons, 44 lessons with notes).');
