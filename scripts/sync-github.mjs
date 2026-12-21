import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import path from 'node:path';
const owner = 'sgnancharan';
const excluded = new Set(['jaldi-5','sgnancharan','sgnancharan.github.io','my-portfolio','ganesh-the-festival-quest']);
const dir = path.resolve(process.argv[2] || 'public', 'data');
const target = path.join(dir, 'github-repositories.json');
const allowed = r => typeof r.name === 'string' && !excluded.has(r.name.toLowerCase()) && r.visibility === 'public' && !r.private && !r.fork && !r.archived && r.full_name?.toLowerCase() === `${owner}/${r.name.toLowerCase()}`;
const safe = r => ({name:r.name,full_name:r.full_name,html_url:`https://github.com/${owner}/${encodeURIComponent(r.name)}`,visibility:'public',default_branch:r.default_branch,description:r.description??null,language:r.language??null,updated_at:r.updated_at??null});
await mkdir(dir,{recursive:true});
let repositories=[];
try {
  for(let page=1;page<=100;page++) {
    const url=`https://api.github.com/users/${owner}/repos?type=owner&per_page=100&page=${page}`;
    const res=await fetch(url,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(15000)});
    if(!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
    const rows=await res.json();
    if(!Array.isArray(rows)) throw new Error('Invalid GitHub response');
    repositories.push(...rows.filter(allowed).map(safe));
    if(rows.length<100) break;
    if(page===100) throw new Error('Pagination limit reached');
  }
  const unique=[...new Map(repositories.map(r=>[r.full_name.toLowerCase(),r])).values()];
  const tmp=target+'.tmp';
  await writeFile(tmp,JSON.stringify({owner,source:'GitHub public REST API',syncedAt:new Date().toISOString(),repositories:unique},null,2)+'\n');
  await rename(tmp,target);
  console.log(`Refreshed ${unique.length} public showcase candidates.`);
} catch (err) {
  console.warn(`GitHub refresh failed: ${err.message}. Checking existing cache.`);
  try {
    const cache=JSON.parse(await readFile(target,'utf8'));
    if(!Array.isArray(cache.repositories)) throw new Error('Invalid cache');
    cache.repositories=cache.repositories.filter(allowed).map(safe);
    const tmp=target+'.tmp';
    await writeFile(tmp,JSON.stringify(cache,null,2)+'\n'); await rename(tmp,target);
    console.log(`Retained ${cache.repositories.length} cached candidates.`);
  } catch (cacheError) { console.error(`No usable cache: ${cacheError.message}`); process.exitCode=1; }
}
