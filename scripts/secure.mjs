import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';

// Hash the inline Next bootstrap and hydration payload of each exported page.
for(const path of readdirSync('out',{recursive:true})){
  if(!path.endsWith('.html'))continue;
  const file='out/'+path;
  const html=readFileSync(file,'utf8');
  const hashes=new Set();
  for(const [,attrs,body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
    if(/\bsrc=|application\/ld\+json/i.test(attrs))continue;
    hashes.add("'sha256-"+createHash('sha256').update(body.replace(/\r\n?/g,'\n')).digest('base64')+"'");
  }
  const policy="default-src 'self'; base-uri 'none'; object-src 'none'; frame-src 'none'; form-action 'none'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' "+[...hashes].join(' ');
  const head='<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="'+policy+'">';
  if(!html.includes('<head>'))throw Error(file);
  writeFileSync(file,html.replace(/<head>(<meta charSet="utf-8"\s*\/?>)?/i,s=>s+head));
}
