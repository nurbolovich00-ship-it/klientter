// Клиенттер тек осы телефонда сақталады (localStorage), ешқайда жіберілмейді.
{
const K='klientter-v1';let cb=null;
const read=()=>JSON.parse(localStorage.getItem(K)||'{}');
const write=o=>{localStorage.setItem(K,JSON.stringify(o));fire()};
const fire=()=>cb&&cb({metadata:{fromCache:false},docs:Object.entries(read()).map(([id,d])=>({id,data:()=>d}))});
const col={doc:id=>({async set(d){const o=read();o[id]=d;write(o)},async delete(){const o=read();delete o[id];write(o)}}),onSnapshot(f,err){cb=f;queueMicrotask(()=>{try{fire()}catch(e){err(e)}})}};
window.claude={use:async n=>n==='user'?{id:async()=>'me'}:n==='db'?{collection:()=>col}:null};
window.backup={
  async save(){const f=new File([JSON.stringify({app:K,clients:read()})],'klientter-koshirme.json',{type:'application/json'});
    if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')throw e;return false}return true}
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return true},
  async load(file){const j=JSON.parse(await file.text());if(j?.app!==K||!j.clients||typeof j.clients!=='object')throw Error('format');
    const o=read();let n=0;for(const [id,c] of Object.entries(j.clients))if(/^c[a-z0-9]+$/.test(id)&&c&&typeof c.name==='string'&&!(o[id]&&(o[id].updated||0)>=(c.updated||0))){o[id]=c;n++}write(o);return n}};
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
