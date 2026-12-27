import fs from 'node:fs'
const assets=Object.fromEntries(['index.html','app.js','preguntas.json'].map(n=>['/'+n,fs.readFileSync(n,'utf8')]))
fs.mkdirSync('worker',{recursive:true})
fs.writeFileSync('worker/index.js','const files='+JSON.stringify(assets)+';\n'+fs.readFileSync('server.mjs','utf8'))
