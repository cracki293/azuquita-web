/**
 * Azuquita admin API — Cloudflare Worker
 * Required secrets: ADMIN_PASSWORD, SESSION_SECRET, GITHUB_TOKEN.
 * GITHUB_TOKEN must be a fine-grained token limited to this repo, Contents: Read and write.
 */
const OWNER = "cracki293";
const REPO = "azuquita-web";
const BRANCH = "main";
const COOKIE = "__Host-azuquita_session";
const encoder = new TextEncoder();

function json(data, status=200, headers={}) {
  return new Response(JSON.stringify(data), {status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...headers}});
}
function b64u(bytes) {
  let s=""; for (const b of bytes) s+=String.fromCharCode(b);
  return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function unb64u(s) { return Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((s.length+3)%4)),c=>c.charCodeAt(0)); }
async function key(secret) { return crypto.subtle.importKey("raw",encoder.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]); }
async function sign(payload, secret) {
  const body=b64u(encoder.encode(JSON.stringify(payload)));
  const sig=await crypto.subtle.sign("HMAC",await key(secret),encoder.encode(body));
  return body+"."+b64u(new Uint8Array(sig));
}
async function verify(token, secret) {
  if(!token || token.length>2048) return false;
  const [body,sig,...rest]=token.split(".");
  if(!body||!sig||rest.length) return false;
  try {
    const ok=await crypto.subtle.verify("HMAC",await key(secret),unb64u(sig),encoder.encode(body));
    if(!ok) return false;
    const p=JSON.parse(new TextDecoder().decode(unb64u(body)));
    return p.exp>Date.now() && p.sub==="admin";
  } catch { return false; }
}
function cookie(value,maxAge) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
function sameOrigin(request) {
  const origin=request.headers.get("Origin");
  return !origin || origin===new URL(request.url).origin;
}
async function github(env, method="GET", body) {
  const url="https://api.github.com/repos/"+OWNER+"/"+REPO+"/contents/data/menu.json";
  const r=await fetch(url,{method,headers:{
    "Authorization":"Bearer "+env.GITHUB_TOKEN,
    "Accept":"application/vnd.github+json",
    "X-GitHub-Api-Version":"2022-11-28",
    "User-Agent":"azuquita-admin"
  },body:body?JSON.stringify(body):undefined});
  const data=await r.json().catch(()=>({}));
  if(!r.ok) throw new Error("GitHub API error "+r.status);
  return data;
}
function validMenu(data) {
  if(!data || !Array.isArray(data.productos) || !data.config || !Array.isArray(data.promos)) return false;
  if(data.productos.length>250 || data.promos.length>30) return false;
  return data.productos.every(p=>p && typeof p.n==="string" && p.n.length<=100 &&
    typeof p.c==="string" && p.c.length<=60 && Number.isFinite(Number(p.p)) &&
    Number(p.p)>=0 && Number(p.p)<=100000 && (!p.f || (typeof p.f==="string" && p.f.length<=200000)));
}
export default {
 async fetch(request,env) {
  const url=new URL(request.url);
  if(!url.pathname.startsWith("/api/admin/")) return env.ASSETS.fetch(request);
  if(!sameOrigin(request)) return json({error:"Origen no permitido"},403);
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:{"Allow":"GET,POST,PUT,OPTIONS"}});
  if(!env.ADMIN_PASSWORD || !env.SESSION_SECRET || !env.GITHUB_TOKEN) return json({error:"Backend sin configurar. El administrador no está habilitado."},503);
  if(url.pathname==="/api/admin/login" && request.method==="POST") {
    const body=await request.json().catch(()=>null);
    if(!body || typeof body.password!=="string" || body.password.length>256) return json({error:"Solicitud inválida"},400);
    // Rate limiting MUST also be enabled with a Cloudflare WAF rate-limit rule for this endpoint.
    const a=encoder.encode(body.password), b=encoder.encode(env.ADMIN_PASSWORD);
    let diff=a.length^b.length; for(let i=0;i<Math.max(a.length,b.length);i++) diff|=(a[i]||0)^(b[i]||0);
    if(diff!==0) return json({error:"Credenciales incorrectas"},401);
    const token=await sign({sub:"admin",exp:Date.now()+8*60*60*1000},env.SESSION_SECRET);
    return json({ok:true},200,{"Set-Cookie":cookie(token,8*60*60)});
  }
  if(url.pathname==="/api/admin/logout" && request.method==="POST")
    return json({ok:true},200,{"Set-Cookie":cookie("",0)});
  const token=(request.headers.get("Cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);
  if(!await verify(token,env.SESSION_SECRET)) return json({error:"Sesión no válida"},401);
  try {
    if(url.pathname==="/api/admin/menu" && request.method==="GET") {
      const data=await github(env);
      const decoded=atob(data.content.replace(/\n/g,""));
      const bytes=Uint8Array.from(decoded,c=>c.charCodeAt(0));
      return new Response(bytes,{headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
    }
    if(url.pathname==="/api/admin/menu" && request.method==="PUT") {
      const data=await request.json().catch(()=>null);
      if(!validMenu(data)) return json({error:"Catálogo inválido"},400);
      let sha;
      try { sha=(await github(env)).sha; } catch(e) { if(!String(e).includes("404")) throw e; }
      const content=btoa(unescape(encodeURIComponent(JSON.stringify(data,null,2))));
      const saved=await github(env,"PUT",{message:"Admin: actualizar catálogo Azuquita",content,branch:BRANCH,sha});
      return json({ok:true,sha:saved.content.sha});
    }
    return json({error:"Ruta no encontrada"},404);
  } catch(e) { return json({error:"No se pudo completar la operación"},502); }
 }
};
