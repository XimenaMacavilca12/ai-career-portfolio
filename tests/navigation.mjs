import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
const pages=readdirSync(new URL('../dist/',import.meta.url)).filter(name=>name.endsWith('.html'));
const expected=['./','projects.html','personas.html','consulting-plan.html','integrated-build.html#projects','integrated-build.html#experience','integrated-build.html#improve-and-hand-off'];
for(const file of pages){
 const nav=read(file).match(/<nav class="xm-links"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
 assert.ok(nav,file);
 const targets=[...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(targets,expected,file);
 for(const target of targets){
  const [page,id]=target.split('#');
  const html=read(page==='./'?'index.html':page);
  if(id)assert.ok(html.includes('id="'+id+'"'),target);
 }
}
console.log(pages.length+' pages passed, '+pages.length*expected.length+' links checked');
