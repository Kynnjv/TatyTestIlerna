const postcards=[
 ['Costa de miel','saluda con la patita',3,4,'#ffe8cd','#ffc5ae','#86cdd6','#ffe1ac','#fff4ba'],
 ['Noche de estrellas','mira hacia las estrellas',8,6,'#e7e4ff','#655ba3','#756bb2','#b2afe1','#fff4ce'],
 ['Sierra Nevada','salta en la nieve',4,5,'#e1f3fc','#92cbef','#82aacb','#eefaff','#fff7cc'],
 ['Prado de lavanda','corre entre flores',1,8,'#ede7ff','#f4c8ed','#a59ad6','#d1c2f6','#fff0b8'],
 ['Isla de coral','se estira junto al mar',6,6,'#ffe3de','#f8ac99','#659eb7','#ffd5a9','#ffefc0'],
 ['Bosque de menta','juega en el bosque',7,6,'#dcf5ed','#9cded2','#5faf9b','#acdec1','#fff6bd'],
 ['Tarde de paseo','pasea por las dunas',2,8,'#fff0d9','#ffc179','#e6a56d','#f8d59b','#fff7dc'],
 ['Bahía tranquila','descansa frente al agua',0,6,'#dfeffd','#afc9f8','#739cd2','#f4daba','#fff2c9']
]
const messages={
 perfect:[
 '¡Diez de diez, Tati! Te doy las dos patitas.',
 'Ni una en blanco, ni una fallada. ¡Me dejaste sin tarea de repaso!',
 '¡Pleno! Si yo llevara el boletín, le pondría una huella dorada.',
 'Hoy te ganaste el mejor lugar del sillón. Y eso que es mi favorito.',
 '¡Todo bien! Voy a ronronear un rato en tu honor.',
 '¡Qué puntería, Tati! Hoy acertaste hasta la última.'
 ],
 pass:[
 '¡Aprobaste, Tati! Chocá esos cinco. Yo pongo la patita.',
 '¡Bien ahí! Te guardé un lugar al sol para festejar.',
 'Misión cumplida. Estirá la espalda como yo y regalate una pausa.',
 '¡Aprobaste! Hoy el ronroneo va por vos.',
 '¡Qué lindo verte llegar hasta acá! Ahora nos toca un ratito de playa.',
 '¡Lo sacaste adelante! ¿Una vuelta por la orilla antes de seguir?'
 ],
 practice:[
 'Tati, elegí una pregunta que te haya costado. La miramos juntas, sin apuro.',
 'Un tropezón y cuatro patitas para volver a empezar. Estoy con vos.',
 'Hoy ya sabés qué repasar. El próximo paso puede ser cortito.',
 'Apoyá los pies en el piso y aflojá los hombros. Yo me quedo acá.',
 'Probemos con una tanda más chica cuando tengas ganas. Cinco preguntas y una pausa.',
 'Una nota cuenta cómo salió este intento. Yo también vi el esfuerzo que hiciste.'
 ],
 timeout:[
 'Se terminó el tiempo, Tati. Te guardé la corrección para que la mires tranquila.',
 'El reloj ya paró. Ahora podés leer cada explicación a tu ritmo.',
 'Se acabó la cuenta atrás. ¿Nos tomamos un respiro antes de repasar?',
 'Para la próxima, probá marcar las dudosas y volver al final. Yo te acompaño.',
 'La entrega ya está hecha. Primero una pausa y después miramos cómo te fue.',
 'Guardemos el reloj un ratito. Podés practicar sin límite de tiempo.'
 ],
 blank:[
 'Quedaron algunas en blanco. Podés volver a esos temas sin reloj.',
 'Una pregunta por vez, Tati. Para la próxima elegí una tanda cortita.',
 'Las que quedaron en blanco también nos dan pistas para el repaso.',
 '¿Probamos primero en modo práctica? Así vemos las explicaciones al momento.',
 'Te acompaño con las pendientes. Empezá por la que te dé más curiosidad.',
 'Ya cerramos esta tanda. Cuando quieras, retomamos con calma.'
 ]}
function mood(r,g){
 if(+g.mark===10&&g.ok===r.q.length)return 'perfect'
 if(r.auto)return 'timeout'
 if(+g.mark>=r.cut)return 'pass'
 return g.blank>g.bad?'blank':'practice'
}
function deal(r){
 const last=log[0]?.card
 const next=(n,k)=>Number.isInteger(k)?(k+1+Math.floor(Math.random()*(n-1)))%n:Math.floor(Math.random()*n)
 r.card={scene:next(postcards.length,last?.scene),line:next(6,last?.line)}
}
function cat(i){
 const [,alt,row,n]=postcards[i]
 return `<span class="kitty" role="img" aria-label="Luna ${alt}" style="--row:${row};--frames:${n-1};--duration:${n*.18}s"></span>`
}
function landscape(i){
 const [name,,,n,bg,sky,water,sand,sun]=postcards[i]
 const night=i===1,sea=[0,1,4,7].includes(i)
 const trees=[320,355,399,440].map((x,k)=>`<path fill="#356e64" transform="translate(${x} 150) scale(${.55+k*.24})" d="M-3 15V0H-24L-10-24H-20L0-69 20-24H10L24 0H3V15Z"/>`).join('')
 const stars=Array.from({length:18},(_,j)=>`<path fill="#fff9d6" transform="translate(${90+(j*73)%340} ${12+(j*41)%98}) scale(${j%3*.25+.4})" d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z"/>`).join('')
 const art=`<svg preserveAspectRatio="none" viewBox="0 0 460 260" aria-hidden="true">
 <defs><linearGradient id="lSky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${bg}"/></linearGradient></defs>
 <path fill="url(#lSky)" d="M0 0H460V260H0Z"/><circle cx="356" cy="72" r="44" fill="${sun}"/>
 ${night?stars:'<path fill="white" opacity=".65" d="M88 60q8-14 23-10 15-30 38-5 24-4 30 15M270 89q14-18 25-11 20-28 37-1 13-1 22 12"/>'}
 ${i===2?'<path fill="#7896c0" d="M0 172 114 54 220 165 320 91 380 134 428 47 460 93V200H0Z"/><path fill="white" d="m75 94 39-40 38 40-28-12-9 12-14-14ZM393 109l35-62 32 46v14l-33-29-8 20-8-7Z"/>':''}
 <path d="M0 153Q95 110 190 139T460 124V260H0Z" fill="${water}"/>
 ${sea?'<path stroke="#fff" opacity=".65" stroke-width="4" stroke-linecap="round" d="M315 143h62m-36 11h56m-84 10h39m-249-9h35"/>':''}
 ${i===5?trees:''}
 <path fill="${sand}" d="M0 196Q120 165 254 192T460 173V260H0Z"/>
 ${i===3||i===5?Array.from({length:34},(_,j)=>`<circle cx="${65+j*12}" cy="${208+j*17%50}" r="${2+j%4}" fill="${['#fff9ec','#ffdf85','#936aba'][j%3]}"/>`).join(''):''}
 ${i===4?'<path stroke="#936459" stroke-width="10" fill="none" d="M418 202Q384 124 418 56"/><path fill="#357e79" d="M414 61Q360 10 313 65Q374 49 403 68Q345 57 341 120Q370 83 413 73Q458 95 460 115V70L432 60 460 51V24Q432 25 414 61"/>':''}
 <ellipse cx="227" cy="228" rx="72" ry="9" fill="#453464" opacity=".18"/></svg>`
 return `<aside class="vista" aria-label="${name}">${art}${cat(i)}<span class="place">${name}</span></aside>`
}
function postcard(r,k,shift=0){
 const g=grade(r),base=r.card||{scene:r.start%8,line:r.start%6}
 const i=(base.scene+shift)%8,phrase=messages[mood(r,g)][(base.line+shift)%6]
 return `<section class="souvenir" style="--paper:${postcards[i][4]}"><div class="summary"><span class="eyebrow">${r.auto?'TIEMPO AGOTADO · ENTREGA AUTOMÁTICA':'TEST COMPLETADO'}</span><h1>${g.mark} / 10 · ${+g.mark>=r.cut?'¡Aprobaste!':'A seguir practicando'}</h1><p aria-live="polite">${phrase}</p><button class="moreCat" onclick="nextCard(${k},${shift+1})">Otra postal de Luna ↻</button></div>${landscape(i)}</section>`
}
function nextCard(k,n){
 $('souvenir').innerHTML=postcard(log[k],k,n)
 $('souvenir').querySelector('button').focus({preventScroll:true})
}

const $=id=>document.getElementById(id),subjects=['Anatomía por la imagen','Atención al paciente','Forense','Itinerario personal para la empleabilidad I','Protección radiológica'],links=['anatomia-imagen-30',null,null,null,'proteccion-radiologica-ilerna'],modes=['Examen','Práctica','Repaso por tema','Solo falladas']
const paths=['M9 4a3 3 0 0 0-5 3 4 4 0 0 0-1 7 4 4 0 0 0 5 5q4 4 4-2V6Q12 1 9 4M15 4a3 3 0 0 1 5 3 4 4 0 0 1 1 7 4 4 0 0 1-5 5q-4 4-4-2M5 8q4 0 3 3m11-3q-4 0-3 3M5 16q0-3 3-2m11 2q0-3-3-2','M12 21 3 12C-2 4 8 0 12 7 16 0 26 4 21 12ZM5 12h4l2-3 2 6 2-3h4','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M6 10q4-8 8 0m-6 2q2-6 4 0','M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 12v4','M12 3 21 6v5q0 6-9 11Q3 17 3 11V6ZM8 12l3 3 5-6','M5 4h14v18H5zM9 2h6v4H9zM9 11h6m-6 5h4','M4 20 5 15 17 3 21 7 9 19ZM14 6l4 4','M12 6Q9 3 2 4v15q7-1 10 2 3-3 10-2V4q-7-1-10 2v15','M3 11a9 9 0 1 1 2 7M3 4v7h7']
function tile(i,title,desc,action,disabled=false){let [bg,fg]=[['eae5ff','7557cc'],['d9f4ed','228571'],['ffeadc','c56333'],['deedff','4271b6'],['ffefc9','a87713']][i%5];return `<button class="tile" onclick="${action}" ${disabled?'disabled':''}><span class="icon" style="background:#${bg}"><svg width="30" height="30" viewBox="0 0 24 24"><path d="${paths[i]}" stroke="#${fg}" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="arrow">→</span><strong>${title}</strong><small>${desc}</small></button>`}
let bank=[],s=JSON.parse(localStorage.lunaSession||'null'),log=JSON.parse(localStorage.lunaLogV5||localStorage.lunaLog||'[]'),sub=0,mode=0,view='',offset=0
const save=()=>{localStorage.lunaSession=JSON.stringify(s)},hero=(a,b,c)=>`<div class="hero">${$('scene').innerHTML}${cat(0)}<div><span class="eyebrow">${a}</span><h1>${b}</h1><p>${c}</p></div></div>`
function render(v,h){view=v;$('study').className=v==='history'?'':'on';$('historyBtn').className=v==='history'?'on':'';$('app').innerHTML=h;scrollTo(0,0)}
const back=(fn,label)=>`<button class="back" onclick="${fn}">← ${label}</button>`
function home(){if(!bank.length)return;render('home',hero('TU ESPACIO DE ESTUDIO','¡Hola, Tati!','¿Qué vamos a estudiar hoy?')+(s?`<div class="panel spread"><strong>${subjects[s.sub]} · ${modes[s.mode]}</strong><button class="primary" onclick="question()">Continuar test</button></div>`:'')+`<div class="spread heading"><h2>Mis asignaturas</h2><small>${subjects.length} asignaturas · ${bank.length} preguntas</small></div><div class="cards">${subjects.map((n,i)=>{let a=bank.filter(q=>q.asignatura===i&&!isReview(q));return tile(i,n,`${a.length} preguntas · ${new Set(a.map(q=>q.tema)).size} temas · +40 de repaso`,`choose(${i})`)}).join('')}</div><p class="note">4 opciones por pregunta · Banco de práctica · Cada asignatura incluye Videotutorías y un repaso independiente.</p>`)}
function failed(i){let ids=new Set;for(let r of [...log].reverse())if(r.sub===i)r.q.forEach((q,j)=>{if(r.a[j]===q.correcta)ids.delete(q.id);else if(r.a[j]!=null)ids.add(q.id)});return ids}
const references=[[4,"repaso-proteccion-radiologica","Repaso general de protección radiológica"],[4,"proteccion-radiologica-planes-emergencia","Planes de emergencia"],[4,"proteccion-radiologica-garantia-calidad","Garantía de calidad"],[4,"proteccion-radiologica-gestion-transporte-material-radi","Residuos y transporte"],[4,"proteccion-radiologica-caracterizacion-instalaciones-radiactivas","Instalaciones radiactivas"],[4,"proteccion-radiologica-aplicacion-protocolo","Protocolos de protección"],[1,"atencion-paciente-comunicacion-apoyo-psicologico","Comunicación y apoyo psicológico"],[1,"atencion-paciente-documentacion-sanitaria","Documentación sanitaria"],[1,"atencion-paciente-sistema-sanitario-espana","Sistema sanitario español"],[4,"cuestionario-magnitudes-unidades-radiologicas","Magnitudes y unidades"],[3,"cuestionario-prevencion-riesgos-laborales-14","Prevención de riesgos laborales"],[3,"cuestionario-itinerario-personal-para-empleabilidad-i-ipe-i-1","Perfil profesional y empleo"],[2,"cuestionario-toxicologia-forense-1","Toxicología forense"],[2,"ciencias-forenses-muestras-biologicas-utilidad-forense","Muestras de interés forense"],[2,"ciencias-forenses-toxicos-muestras-biologicas-ll","Tóxicos y muestras II"],[2,"ciencias-forenses-toxicos-toma-muestras","Tóxicos y toma de muestras"],[4,"proteccion-radiologica-efecto-biologico-radiaciones-ionizantes-ii","Efectos biológicos II"],[4,"proteccion-radiologica-efecto-biologico-radiaciones-ionizantes","Efectos biológicos I"],[0,"analisis-tecnica-empleada-anatomia-imagen","Análisis de la técnica de imagen"],[0,"conceptos-fundamentales-anatomia-imagen","Conceptos fundamentales"],[4,"proteccion-radiologica-deteccion-dosimetria-radiacion","Detección y dosimetría"],[4,"proteccion-radiologica-introduccion-magnitudes-unidades-radiologicas","Introducción a las magnitudes"],[0,"anatomia-imagen-30","Examen general"],[0,"anatomia-imagen-sistema-endocrino-aparato-genital","Endocrino y aparato genital"],[0,"anatomia-imagen-aparato-digestivo-urinario","Digestivo y urinario"],[0,"anatomia-imagen-aparato-respiratorio-digestivo","Respiratorio y digestivo"],[0,"tema-2-ilerna-anatomia-imagen","Técnicas de imagen"],[0,"anatomia-sistema-cardiocirculatorio-respiratorio","Circulación y respiración"],[0,"huesos-i-anatomia-imagen","Huesos I"],[0,"huesos-musculo-ii-anatomia-para-imagen","Huesos y músculos II"],[0,"anatomia-imagen-sistema-nervioso-sentidos","Sistema nervioso y sentidos"],[4,"proteccion-radiologica-ilerna","Protección radiológica · test externo adicional"]]
function sourcesPanel(i){
 const matches=references.filter(([subject])=>subject===i)
 return `<details class="panel"><summary>${matches.length} tests de consulta en Daypo</summary><p>Los ejercicios de Luna son de elaboración propia. Los enlaces externos se abren aparte y no cuentan para tu nota.</p><ol>${matches.map(([,slug,title])=>`<li><a href="https://www.daypo.com/${slug}.html" target="_blank" rel="noopener noreferrer">${title} ↗</a></li>`).join('')}</ol></details>`
}
function manualHint(q){
 if(q.lookup!==undefined)return q.lookup?' · Coincidencia de términos en '+q.lookup:' · Sin coincidencia directa en el material'
 if(q.manual==null)return ''
 return !q.manual?' · Ampliación sin referencia directa':q.manual.includes('-')?' · Tema relacionado en el manual, págs. '+q.manual:' · Coincidencia de términos en el manual, pág. '+q.manual
}
function reference(q){
 const r=references[q.referencia]
 return r?` · <a href="https://www.daypo.com/${r[1]}.html" target="_blank" rel="noopener noreferrer">Test de referencia ↗</a>`:''
}
const special=['Videotutorías','Test ILERNA Plataforma']
function openBank(i){config(2);$('topic').value=special[i];groups()}
function groups(){
 const t=$('topic').value, g=$('group')
 const names=[...new Set(pool().filter(q=>q.tema===t&&q.grupo).map(q=>q.grupo))]
 $('groupLabel').hidden=!names.length
 $('groupLabel').style && ($('groupLabel').style.display=names.length?'':'none')
 g.innerHTML='<option value="">Todas</option>'+names.map(x=>'<option>'+x+'</option>').join('')
 g.value=''
 limit()
}
function studyBanks(i){
 const list=bank.filter(q=>q.asignatura===i)
 const cards=special.map((t,j)=>{
  const rows=list.filter(q=>q.tema===t)
  return rows.length?tile(j+5,t,rows.length+' preguntas · '+new Set(rows.map(q=>q.grupo)).size+(j?' PAC':' clases'),'openBank('+j+')'):''
 }).join('')
 return `<h2>Prepará el examen</h2><div class="cards">${cards}${tile(7,'Repaso general','40 preguntas · Todas las clases','openReview()')}</div><p class="note">Para practicar con reloj, elegí Examen y marcá el banco que querés usar. ${i===0?'El tema 3 (Oncología) queda solo para práctica y repaso. ':''}${i===2?'Forense se basa en las videotutorías.':'Las referencias al manual son orientativas.'}</p>`
}
function openReview(){config(1);$('onlyReview').checked=true;switchBank($('onlyReview'))}
function choose(i){sub=i;let n=failed(i).size;render('choose',back('home()','Asignaturas')+`<h1>${subjects[i]}</h1><p>Elegí el tipo de test</p><div class="cards heading">${modes.map((m,j)=>tile(5+j,m,['Con tiempo y corrección al entregar','Corrección después de cada respuesta','Elegí qué tema reforzar',n+' errores pendientes'][j],`config(${j})`,j===3&&!n)).join('')}</div>${studyBanks(i)}${sourcesPanel(i)}`)}
const oncology=new Set(['anat-17','anat-18','anat-19','anat-20'])
const isReview=q=>q.id.startsWith('rep-')
const isNew=q=>/^(vt|pac)-/.test(q.id)
function reviewOnly(){return mode!==3&&!!$('onlyReview')?.checked}
function switchBank(box){
 for(const id of ['onlyNew','onlyReview','previous']){
  if(box.checked&&box!==$(id)&&$(id))$(id).checked=false
 }
 $('topic').value=''
 topics()
}
function pool(){
 const misses=mode===3?failed(sub):null
 const review=reviewOnly(),previous=sub!==0&&$('previous')?.checked,fresh=$('onlyNew')?.checked
 return bank.filter(q=>q.asignatura===sub&&(mode!==0||!oncology.has(q.id))&&
   (misses?misses.has(q.id):review?isReview(q):previous?q.id.startsWith("nr-"):!isReview(q)&&(!fresh||isNew(q))))

}
function topics(){
 const t=$('topic'),last=t.value, names=[...new Set(pool().map(q=>q.tema))]
 t.innerHTML=(mode===2||reviewOnly()?'':'<option value="">Todos los temas</option>')+names.map(name=>`<option>${name}</option>`).join('')
 if(reviewOnly())t.value='Repaso general'
 else if($('onlyNew')?.checked&&names.length===1)t.value=names[0]
 else if(names.includes(last))t.value=last
 else t.value=mode===2?names[0]:''
 groups()
}
function config(m){mode=m;render('config',back('choose(sub)',subjects[sub])+`<h1>${modes[m]}</h1><form class="panel" onsubmit="start(event)">${m===3?'':`<label class="row"><input type="checkbox" id="onlyNew" onchange="switchBank(this)"> Solo preguntas nuevas (${bank.filter(q=>q.asignatura===sub&&isNew(q)).length})</label><label class="row"><input type="checkbox" id="onlyReview" onchange="switchBank(this)"> Repaso general (40)</label><small>Banco independiente · ${sub===2?'Videotutorías de Forense':'Diapositivas y manual de ILERNA'}</small>${sub===0?'':`<label class="row"><input type="checkbox" id="previous" onchange="switchBank(this)"> Banco anterior de referencia (${bank.filter(q=>q.asignatura===sub&&q.id.startsWith('nr-')).length})</label>`}<br>`}<div class="fields"><label>Tema<select id="topic" onchange="groups()">${m===2?'':'<option value="">Todos los temas</option>'}${[...new Set(pool().map(q=>q.tema))].map(t=>`<option>${t}</option>`).join('')}</select></label><label id="groupLabel" hidden>Clase o PAC<select id="group" onchange="limit()"></select></label><label>Preguntas <small id="available"></small><input id="num" type="number" min="1" required><span id="quick" class="row wrap"></span></label><label>Minutos ${m?'(0 sin límite)':''}<input id="minutes" type="number" min="${m?0:1}" max="240" required value="${m?0:10}"></label><label>Nota de corte sobre 10<input id="cut" type="number" min="0" max="10" step=".1" required value="5"></label><label>Resta por fallo<select id="pen"><option value="0">Sin penalización</option><option value=".25">−0,25</option><option value="0.3333333333333333">−1/3</option><option value=".5">−0,50</option><option value="1">−1</option></select></label></div><div class="row wrap heading"><label><input id="mix" type="checkbox" checked> Mezclar preguntas</label><label><input id="opts" type="checkbox" checked> Mezclar opciones</label>${m?'':'<label><input id="strict" type="checkbox" checked> Avisar al cambiar de pestaña</label>'}</div><p>Un acierto suma 1. En blanco suma 0. La nota mínima es 0.</p><div class="spread heading"><small>${m?'Verás la corrección al responder.':'Las soluciones se muestran al entregar.'}</small><button class="primary">Empezar test →</button></div></form>`);groups()}
const selection=()=>pool().filter(q=>!$('topic').value||(q.tema===$('topic').value&&(!$('group')?.value||q.grupo===$('group').value)))
function limit(){
 const n=selection().length
 $('num').max=n
 $('num').value=reviewOnly()?n:Math.min(n,10)
 $('available').textContent='(de 1 a '+n+')'
 $('quick').innerHTML=[5,10,20,30,50,100].filter(x=>x<n).concat(n).map(x=>`<button type="button" class="tag" onclick="$('num').value=${x}">${x===n?'Todas':x}</button>`).join('')
}
function shuffle(a,yes){if(yes)for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(e){e.preventDefault();let q=shuffle(selection(),$('mix').checked).slice(0,+$('num').value);launch(q,+$('minutes').value,+$('pen').value,+$('cut').value,$('opts').checked,$('strict')?.checked)}
function launch(q,min,pen,cut,mix,strict){if(s&&!confirm('Hay un test en curso. ¿Descartarlo para empezar otro?'))return;let start=now();s={q,sub,mode,min,pen,cut,strict,start,end:min?start+min*60000:0,i:0,a:q.map(()=>null),flags:q.map(()=>false),orders:q.map(x=>shuffle(x.opciones.map((_,j)=>j),mix)),away:0};save();question()}
function grid(){return `<div class="grid">${s.q.map((_,i)=>`<button aria-label="Pregunta ${i+1}${s.flags[i]?', dudosa':''}" class="${s.flags[i]?'flag':s.a[i]!=null?'answered':''} ${i===s.i?'current':''}" onclick="question(${i})">${i+1}${s.flags[i]?' ⚑':''}</button>`).join('')}</div>`}
const counts=()=>`${s.a.filter(x=>x!=null).length} respondida${s.a.filter(x=>x!=null).length===1?'':'s'} · ${s.a.filter(x=>x==null).length} en blanco · ${s.flags.filter(Boolean).length} dudosa${s.flags.filter(Boolean).length===1?'':'s'}`
function head(){return `<div class="spread"><strong>${subjects[s.sub]} · ${modes[s.mode]}</strong><span class="clock" id="clock"></span></div>${s.away?`<p class="feedback flag">Cambios de pestaña detectados: ${s.away}. El tiempo sigue corriendo.</p>`:''}`}
function explain(q,a){if(q.asignatura===0&&/^(vt|rep)-/.test(q.id))return q.opciones.map((o,j)=>`<div class="feedback ${q.correcta===j?'good':a===j?'bad':''}"><b>${q.correcta===j?'✓ ':''}${o}${a===j?' · Tu respuesta':''}</b></div>`).join('')+'<p>'+q.explicacion+'.</p>'
 return q.opciones.map((o,j)=>`<div class="feedback ${q.correcta===j?'good':a===j?'bad':''}"><b>${q.correcta===j?'✓ ':''}${o}${a===j?' · Tu respuesta':''}</b> — ${q.explicacionOpciones[j]}.</div>`).join('')}
function question(i=s.i){s.i=i;save();let q=s.q[i],a=s.a[i],done=s.mode&&a!=null;render('test',head()+`<div class="exam"><section class="panel"><div class="spread"><small>Pregunta ${i+1} de ${s.q.length}</small><button class="${s.flags[i]?'flag':''}" onclick="s.flags[s.i]=!s.flags[s.i];question()">⚑ ${s.flags[i]?'Dudosa':'Marcar dudosa'}</button></div><div class="bar"><div style="width:${100*s.a.filter(x=>x!=null).length/s.q.length}%"></div></div><h2>${q.enunciado}</h2>${done?explain(q,a)+`<small>${q.fuente}${manualHint(q)}</small>`:s.orders[i].map((j,k)=>`<button class="answer ${a===j?'chosen':''}" onclick="answer(${j})"><b>${'ABCDE'[k]}</b> ${q.opciones[j]}</button>`).join('')}<div class="spread heading"><button onclick="question(s.i-1)" ${i?'':'disabled'}>← Anterior</button>${a!=null&&!done?'<button onclick="answer(null)">Borrar</button>':''}<button class="primary" onclick="${i+1<s.q.length?'question(s.i+1)':'review()'}">${i+1<s.q.length?'Siguiente →':'Revisar'}</button></div></section><aside class="panel"><h3>Preguntas</h3>${grid()}<small>${counts()}</small><button class="secondary full heading" onclick="review()">Revisar antes de enviar</button><small>Guardado en este dispositivo</small></aside></div>`);tick()}
function answer(j){if(!tick())return;s.a[s.i]=j;question()}
function review(){render('review',head()+`<div class="panel"><h2>Antes de entregar</h2><p>${counts()}</p>${grid()}<p>Seleccioná un número para volver a la pregunta.</p><div class="spread heading"><button onclick="question()">Seguir revisando</button><button class="primary" onclick="finish(false)">Entregar</button></div></div>`);tick()}

let base=Date.now()-performance.now(),synced=false
function now(){return Math.floor(base+performance.now())}
async function sync(){try{const res=await fetch('./clock?'+Date.now(),{cache:'no-store'});let date=res.headers.get('Date');if(res.ok&&res.headers.get('content-type')?.includes('application/json'))base=(await res.json()).time-performance.now();else if(date)base=Date.parse(date)-performance.now();else return;synced=true;tick()}catch{}}
function tick(){if(!s||!bank.length)return false;let sec=Math.ceil((s.end-now())/1000);if(s.end&&sec<=0){finish(true);return false}if($('clock')){$('clock').className='clock '+(s.end&&sec<=120?'urgent':'');$('clock').textContent=s.end?((sec<=120?'¡Últimos minutos! · ':'')+String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')):'Sin límite'}return true}
setInterval(tick,400);setInterval(sync,60000);window.addEventListener('online',sync)
document.addEventListener('visibilitychange',()=>{if(!s)return;if(document.hidden&&s.strict){s.away++;save()}else if(!document.hidden){sync();if(tick()&&view==='test')question();else if(s&&view==='review')review()}})
function grade(r){let ok=0,bad=0,total=0,score=0,topics={};r.q.forEach((q,i)=>{let t=topics[q.tema]??={n:0,ok:0};t.n++;total+=q.peso;if(q.correcta===r.a[i]){ok++;t.ok++;score+=q.peso}else if(r.a[i]!=null){bad++;score-=r.pen*q.peso}});return {ok,bad,blank:r.q.length-ok-bad,topics,mark:Math.max(0,10*score/total).toFixed(2)}}
function saveLog(){
 const byId=new Map(bank.map(q=>[q.id,q]))
 localStorage.lunaLogV5=JSON.stringify(log.map(r=>({...r,q:r.q.map(q=>/^(anat|nr|vt|pac|rep)-/.test(q.id)&&byId.has(q.id)?(q.revision===12?"r12:":"")+q.id:q)})))
}
function finish(auto){if(!s)return;s.auto=auto;s.finished=auto?s.end:now();let r=s;deal(r);log.unshift(r);log=log.slice(0,100);saveLog();s=null;save();results(0);submitScore(r)}
async function submitScore(r){
try{let res=await fetch('./submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:r.q.map(q=>q.id),a:r.a,pen:r.pen})})
if(!res.ok)return;let data=await res.json();if(data.mark!==grade(r).mark)return;r.server=data;saveLog();if($('receipt'+r.start))$('receipt'+r.start).textContent='Nota confirmada por el servidor'
}catch{}}
function results(k){let r=log[k],g=grade(r);render('result',`<div id="souvenir">${postcard(r,k)}</div>`+`<div class="panel"><h2>${subjects[r.sub]} · ${modes[r.mode]}</h2><p>${g.ok} aciertos · ${g.bad} fallo${g.bad===1?'':'s'} · ${g.blank} en blanco</p><small>Corte: ${r.cut} · Penalización: ${r.pen.toFixed(2)} · ${Math.floor((r.finished-r.start)/60000)} min · ${r.away} cambio${r.away===1?' registrado':'s registrados'}</small><p><small id="receipt${r.start}">${r.server?'Nota confirmada por el servidor':'Nota calculada en el dispositivo'}</small></p>${Object.entries(g.topics).map(([name,t])=>`<div class="spread note"><b>${name}</b>${t.ok} / ${t.n}</div><div class="bar"><div style="width:${100*t.ok/t.n}%"></div></div>`).join('')}<div class="row wrap">${g.bad?`<button class="primary" onclick="retry(${k})">Repetir falladas (${g.bad})</button>`:''}<button class="secondary" onclick="exportResult(${k})">Exportar CSV</button><button onclick="home()">Volver al inicio</button></div></div><h2>Revisión</h2>${r.q.map((q,i)=>`<details class="panel"><summary>${i+1}. ${q.enunciado} · ${r.a[i]==null?'En blanco':r.a[i]===q.correcta?'Correcta':'Explicar mi fallo'}</summary>${explain(upgrade(q),r.a[i])}<small>${q.tema} · ${q.fuente}${manualHint(q)}${reference(q)}</small></details>`).join('')}`)}
function upgrade(q){
 const current=bank.find(x=>x.id===q.id)
 if(q.opciones.length!==3||current?.opciones.length!==4)return q
 const extra=current.opciones.findIndex(o=>!q.opciones.includes(o))
 if(extra<0||!q.opciones.every(o=>current.opciones.includes(o)))return q
 return {...q,opciones:[...q.opciones,current.opciones[extra]],explicacionOpciones:[...q.explicacionOpciones,current.explicacionOpciones[extra]]}
}
function retry(k){let r=log[k];sub=r.sub;mode=3;launch(shuffle(r.q.filter((q,j)=>r.a[j]!=null&&q.correcta!==r.a[j]).map(upgrade),true),0,0,r.cut,true,false)}
function exportResult(k){let r=log[k],rows=[['Asignatura','Nota','Tema','Pregunta','Respuesta','Correcta','Explicación'],...r.q.map((q,i)=>[subjects[r.sub],grade(r).mark,q.tema,q.enunciado,q.opciones[r.a[i]]||'En blanco',q.opciones[q.correcta],q.explicacion])];let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.map(x=>'"'+x.replaceAll('"','""')+'"').join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Luna-'+r.start+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function historyPage(){if(!bank.length)return;if(s&&!s.mode)return review();render('history','<h1>Historial</h1><p>Últimos 100 tests de este navegador.</p>'+(log.length?log.map((r,k)=>`<button class="panel spread full" onclick="results(${k})"><div>${subjects[r.sub]}<br><small>${modes[r.mode]} · ${new Date(r.finished).toLocaleString('es-ES')}</small></div><span class="tag">${grade(r).mark} / 10 →</span></button>`).join(''):'<div class="panel">Todavía no hay tests terminados.</div>')+back('home()','Asignaturas'))}
function fourOptions(rows){return Array.isArray(rows)&&rows.length>0&&rows.every(q=>q.opciones?.length===4&&new Set(q.opciones).size===4&&q.explicacionOpciones?.length===4)}
function restoreHistory(entries,rows){
 const byId=new Map(rows.map(q=>[q.id,q]))
 return entries.map(r=>({...r,q:r.q.map(item=>{
  if(typeof item!=='string')return item
  const revised=item.startsWith('r12:')
  const current=byId.get(revised?item.slice(4):item)
  return revised?current:current?.previous||current
 })})).filter(r=>r.q.every(Boolean))
}
async function init(){await Promise.race([sync(),new Promise(resolve=>setTimeout(resolve,1500))]);try{const [baseRows,extra,manual,reviewRows,classes]=await Promise.all(['preguntas','ilerna','manual','repaso','clases'].map(async name=>(await fetch('./'+name+'.json?v=12',{cache:'no-store'})).json()))
const rows=[...extra,...reviewRows,...classes.questions.map(q=>classes.previous?.[q.id]?{...q,previous:classes.previous[q.id]}:q),...baseRows.map(q=>q.asignatura===0?{...q,manual:manual[q.id]}:{...q,lookup:classes.links[q.id]})]
if(classes.questions.length!==400||reviewRows.length!==40||extra.length<180||Object.keys(manual).length<392)throw Error('Datos incompletos')
if(!fourOptions(rows))throw Error('Banco anterior');bank=rows;try{localStorage.lunaBank=JSON.stringify(bank)}catch{}}catch{bank=JSON.parse(localStorage.lunaBank||'[]')}if(bank.filter(isReview).length!==200||!bank.some(q=>q.id==='pac-120')||!fourOptions(bank)||!bank.some(q=>q.id==='nr-520')){bank=[];$('app').innerHTML='<p>Conectate para cargar el banco actualizado. Tu progreso está guardado.</p><button class="primary" onclick="location.reload()">Reintentar</button>';return}log=restoreHistory(log,bank);if(s){s.q=s.q.map(upgrade);s.orders.forEach((order,i)=>{if(order.length===3&&s.q[i].opciones.length===4)order.push(3)});save()}if(view!=='result')home();tick()}
init()
