const R=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"Content-Type":"application/json"}});
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,"0")).join("");
export async function onRequestPost({request,env}){
 if(!env.TEACHER_KEY||request.headers.get("Authorization")!=="Bearer "+env.TEACHER_KEY)return R({error:"auth"},401);
 const j=await request.json().catch(()=>null)||{},code=String(j.code||"").trim().toUpperCase().slice(0,30);
 if(!code)return R({error:"bad"},400);
 await env.DB.prepare("insert or ignore into classes(code) values(?)").bind(code).run();
 return R({ok:1});
}
