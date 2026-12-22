import { readFileSync, existsSync } from 'node:fs';
const read=p=>readFileSync('out'+p,'utf8');
const urls=Array.from(read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g), m=>new URL(m[1]));
const problems=new Set(), titles=new Set(), descriptions=new Set();
for(const u of urls){
  const html=read(u.pathname+'index.html');
  const issue=m=>problems.add(u.pathname+' '+m);
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];
  const description=html.match(/<meta name="description" content="(.*?)"/)?.[1];
  if(!title||titles.has(title)) issue('title');
  if(!description||descriptions.has(description)) issue('description');
  titles.add(title);descriptions.add(description);
  if((html.match(/<h1\b/g)||[]).length!==1)issue('h1');
  if(!html.includes('rel="canonical" href="'+u.href+'"'))issue('canonical');
  if(html.includes('content="noindex'))issue('noindex');
  const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  if(!schemas.length)issue('schema');
  schemas.forEach(m=>JSON.parse(m[1]));
  for(const [,path] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
    const dest=new URL(path,u);
    if(!existsSync('out'+decodeURIComponent(dest.pathname)))issue('missing '+dest.pathname);
  }
}
console.log(urls.length,'pages,',titles.size,'unique titles,',descriptions.size,'unique descriptions');
if(problems.size){console.log([...problems].slice(0,20));process.exitCode=1}
