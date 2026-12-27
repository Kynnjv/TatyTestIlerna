import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const bank=JSON.parse(fs.readFileSync('preguntas.json'))
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length)
for(const q of bank){assert.ok(q.opciones[q.correcta]);assert.equal(q.explicacionOpciones.length,q.opciones.length)}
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
