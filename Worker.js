// Cloudflare Worker. Replace this with your Pages origin without a path.
const origin = 'https://YOURNAME.github.io'
export default {
 async fetch(req) {
  if(req.headers.get('Origin')!==origin)return new Response(null,{status:403})
  const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Vary':'Origin'}
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors})
  const path=new URL(req.url).pathname
  if(!['/0','/1'].includes(path)||req.method!=='POST')return new Response(null,{status:404,headers:cors})
  const auth=req.headers.get('Authorization')
  if(!auth?.startsWith('Bearer '))return new Response(null,{status:401,headers:cors})
  const base=path==='/0'?'https://grsai.dakka.com.cn':'https://grsaiapi.com'
  const upstream=await fetch(base+'/v1/chat/completions',{method:'POST',headers:{Authorization:auth,'Content-Type':'application/json'},body:req.body,redirect:'error'})
  return new Response(upstream.body,{status:upstream.status,headers:{...cors,'Content-Type':upstream.headers.get('Content-Type')||'application/json'}})
 }
}
