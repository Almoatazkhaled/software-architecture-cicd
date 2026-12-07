import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const dir = new URL('../dist/',import.meta.url);
const html = await readFile(new URL('index.html',dir),'utf8');
assert(!html.includes('{{'));
assert(html.includes('id="grade-form"'));
for(const [,name] of html.matchAll(/(?:src|href)="\.\/([^" ]+)"/g)) {
  const content=await readFile(new URL(name,dir),'utf8');assert(content.length>0);
  if(name.endsWith('.js')) for(const [,dependency] of content.matchAll(/from '\.\/([^']+)'/g)) assert((await readFile(new URL(dependency,dir),'utf8')).length>0);
}
console.log('Build verification passed: HTML, stylesheet, JS and module imports.');
