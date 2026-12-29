import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const bank=JSON.parse(fs.readFileSync('preguntas.json')).concat(JSON.parse(fs.readFileSync('ilerna.json')),JSON.parse(fs.readFileSync('repaso.json')),JSON.parse(fs.readFileSync('clases.json')).questions)
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length)
for(const q of bank){assert.equal(q.opciones.length,4);assert.equal(new Set(q.opciones).size,4);assert.equal(q.explicacionOpciones[q.correcta],q.explicacion);assert.ok(q.opciones[q.correcta]);assert.equal(q.explicacionOpciones.length,q.opciones.length)}
const el={},ctx={document:{getElementById:id=>el[id]??={},addEventListener(){}},window:{addEventListener(){}},performance,localStorage:{},setInterval(){},scrollTo(){},bankInput:bank}
vm.runInNewContext(fs.readFileSync('app.js','utf8').replace(/init\(\)\s*$/,'')+';bank=bankInput;',ctx)
const run=x=>vm.runInNewContext(x,ctx)
run('launch(bank.slice(0,3),1,.5,5,true,true);answer(0);question(1);answer(0);base+=61000;tick()')
assert.equal(run('s'),null)
assert.ok(run('log[0].auto'))
assert.equal(run('grade(log[0]).mark'),'1.67')
assert.equal(run('failed(0).size'),1)
run('retry(0)')
assert.equal(run('s.q.length'),1)
console.log('Banco, tiempo agotado, penalización, blancos y repaso OK')

run('s=null;launch(bank,0,0,5,true,false)')
assert.ok(run('s.orders.every(o=>o.length===4&&new Set(o).size===4)'))
assert.equal(run('s.a=s.q.map(q=>q.correcta);grade(s).mark'),'10.00')

assert.ok(run('fourOptions(bank)'))
assert.ok(!run('fourOptions([{opciones:[1,2,3]}])'))
assert.ok(run(`bank.every(q=>{
 const original={...q,opciones:q.opciones.filter((_,i)=>i!==(q.correcta+1)%4),explicacionOpciones:q.explicacionOpciones.filter((_,i)=>i!==(q.correcta+1)%4)}
 const updated=upgrade(original)
 return fourOptions([updated])&&original.opciones.every((v,i)=>updated.opciones[i]===v)
})`))

run("s=null;sub=0;mode=0;$('topic').value='';limit()")
assert.equal(+el.num.max,568)
for(const n of [1,5,10,20,30,50,100,568]){
 run("s=null;$('num').value="+n+";start({preventDefault(){}})")
 assert.equal(run("s.q.length"),n)
 assert.equal(run('new Set(s.q.map(q=>q.id)).size'),n)
}
run('s.a=s.q.map(q=>q.correcta);finish(false)')
assert.equal(run('grade(log[0]).mark'),'10.00')
assert.equal(JSON.parse(ctx.localStorage.lunaLogV5)[0].q.length,568)
run("$('topic').value='Endocrino';limit()")
assert.equal(+el.num.max,24)
console.log("Anatomía OK")

assert.equal(bank.length,1508)
assert.equal(new Set(bank.map(q=>q.enunciado.toLowerCase().trim())).size,bank.length)
for (const [i,n] of [180,60,60,60,60].entries()){
 run("s=null;sub="+i+";mode=0;$('topic').value='';$('onlyNew').checked=true;limit()")
 assert.equal(+el.num.max,n)
 assert.ok(run("selection().every(q=>q.asignatura===sub&&isNew(q))"))
 run("choose(sub);config(0);$('num').value="+n+";start({preventDefault(){}})")
 assert.equal(run("s.q.length"),n)
 run("s.a=s.q.map(q=>q.correcta);finish(false)")
 assert.equal(run("grade(log[0]).mark"),'10.00')
}
assert.equal(new Set(bank.filter(q=>q.id.startsWith('nr-')).map(q=>q.referencia)).size,22)
console.log("Las 5 asignaturas y las 22 referencias están cubiertas")
assert.equal(run('new Set(Object.values(messages).flat()).size'),30)
assert.equal(run('new Set(Array.from({length:8},(_,i)=>landscape(i))).size'),8)
run('for(let j=0;j<100;j++){let r={};deal(r);if(r.card.scene===log[0].card.scene||r.card.line===log[0].card.line)throw Error("postal repetida");log[0].card=r.card}')
assert.ok(run('postcard(log[0],0).includes("Otra postal de Luna")'))
for(const [g,r,expected] of [
 [{ok:1,mark:10},{q:[1]},'perfect'],[{mark:6},{cut:5},'pass'],[{mark:4,bad:2,blank:1},{cut:5},'practice'],[{mark:2},{auto:true},'timeout'],[{mark:1,blank:4,bad:1},{cut:5},'blank']
])assert.equal(run('mood('+JSON.stringify(r)+','+JSON.stringify(g)+')'),expected)
console.log("8 postales, 30 frases y 100 cambios sin repetir")

for(const [i,n,size] of [[0,60,6],[1,120,10]]){
 run('s=null;choose(0);openBank('+i+')')
 assert.equal(+el.num.max,n)
 for(const g of run('new Set(selection().map(q=>q.grupo))')){
  el.group.value=g
  run('limit()')
  assert.equal(+el.num.max,size)
 }
}
console.log('10 clases y 12 PAC OK')

run("s=null;sub=0;mode=1;$('topic').value='';$('onlyNew').checked=false;limit()")
assert.equal(+el.num.max,572)
assert.equal(bank.filter(q=>q.asignatura===0).length,612)

for(const m of [0,1,2]){
 run('s=null;choose(0);config('+m+')')
 assert.ok(el.app.innerHTML.includes('Solo preguntas nuevas (180)'))
 assert.ok(el.app.innerHTML.includes('Repaso general (40)'))
 run("Object.assign($('onlyReview'),{checked:true,id:'onlyReview'});switchBank($('onlyReview'))")
 assert.equal(+el.num.max,40)
 assert.equal(+el.num.value,40)
 assert.ok(run('selection().every(q=>isReview(q)&&!isNew(q)&&q.fuente.includes("Manual ILERNA"))'))
 assert.equal(run('new Set(selection().map(q=>q.grupo)).size'),10)
 run("start({preventDefault(){}});s.a=s.q.map(q=>q.correcta);finish(false)")
 assert.equal(run('grade(log[0]).mark'),'10.00')
 run("Object.assign($('onlyNew'),{checked:true,id:'onlyNew'});switchBank($('onlyNew'))")
 assert.equal(el.onlyReview.checked,false)
 assert.equal(run('pool().length'),180)
 assert.ok(run('pool().every(isNew)'))
}
console.log("Repaso independiente y filtro de 180 OK")

for(const i of [1,2,3,4]){
 run('s=null;choose('+i+');openReview()')
 assert.equal(+el.num.max,40)
 assert.equal(run('selection().every(q=>q.asignatura===sub&&isReview(q)&&q.fuente.includes("diap.")&&q.fuente.includes("Manual")===(sub!==2))'),true)
 for(const m of [0,1,2]){
  run("mode="+m+";$('onlyNew').checked=true;switchBank($('onlyNew'))")
  assert.equal(+el.num.max,60)
  assert.ok(run("selection().every(q=>q.tema==='Videotutorías')"))
  for(const name of run("new Set(pool().map(q=>q.grupo))")){
   el.group.value=name
   assert.ok(run("selection().length>0"))
  }
  run("$('previous').checked=true;switchBank($('previous'))")
  assert.equal(run("pool().length"),[0,112,80,76,196][i])
  run("$('onlyReview').checked=true;switchBank($('onlyReview'))")
  assert.equal(+el.num.value,40)
  run("start({preventDefault(){}});s.a=s.q.map(q=>q.correcta);finish(false)")
  assert.equal(run("grade(log[0]).mark"),'10.00')
 }
}
console.log("4 materias · filtros, clases y repaso OK")

const revised=JSON.parse(fs.readFileSync('clases.json'))
for(const q of revised.questions){
 assert.match(q.fuente,/diap\. \d+/)
 assert.equal(q.fuente.includes('Manual ILERNA'),q.asignatura!==2)
 q.opciones.forEach((o,j)=>assert.ok(q.explicacionOpciones[j].split(' — ').some(t=>t.toLowerCase()===o.toLowerCase())))
 if(!q.revision)continue
 const previous=revised.previous[q.id]
 assert.equal(previous.correcta,q.correcta)
 const restored=ctx.restoreHistory([{q:[q.id,'r12:'+q.id]}],[{...q,previous}])[0]
 assert.equal(restored.q[0].enunciado,previous.enunciado)
 assert.equal(restored.q[1].enunciado,q.enunciado)
}
console.log("Revisión, opciones e historial OK")
