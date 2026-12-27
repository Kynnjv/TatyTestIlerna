const bank=JSON.parse(files['/preguntas.json'])
export default {async fetch(req,env){
 const path=new URL(req.url).pathname,headers={'Cache-Control':'no-store'}
 if(path==='/clock')return Response.json({time:Date.now()},{headers})
 if(req.method==='POST'&&path==='/submit'){
 const {ids,a,pen}=await req.json()
 if(!Array.isArray(ids)||!ids.length||ids.length>bank.length||!Array.isArray(a)||!(pen>=0&&pen<=1))return new Response(null,{status:400})
 let total=0,sum=0
 for(let i=0;i<ids.length;i++){let q=bank.find(x=>x.id===ids[i]);if(!q)return new Response(null,{status:400});total+=q.peso;sum+=q.peso*(a[i]==null?0:a[i]===q.correcta?1:-pen)}
 return Response.json({finished:Date.now(),mark:Math.max(0,10*sum/total).toFixed(2)},{headers})
 }
 const key=path==='/'?'/index.html':path
 if(!Object.hasOwn(files,key))return new Response('404',{status:404})
 return new Response(files[key],{headers:{...headers,'Content-Type':({'/index.html':'text/html','/app.js':'text/javascript','/preguntas.json':'application/json'})[key]+'; charset=utf-8'}})
}}
