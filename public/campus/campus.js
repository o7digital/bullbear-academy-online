'use strict';
const $=s=>document.querySelector(s), pad=n=>String(n).padStart(2,'0'), clock=n=>'00:'+pad(Math.floor(n)), px=n=>(1.08+n/10000).toFixed(4);
const icons={
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 class:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 lab:'M5 4v4m0 8v4 M3 8h4v8H3z M12 2v3m0 7v5 M10 5h4v7h-4z M19 7v4m0 7v4 M17 11h4v7h-4z',
 log:'M5 4a2 2 0 012-2h12v19H7a2 2 0 01-2-2zM5 18h14M9 7h6M9 11h4',
 mentor:'M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5M22 10v7',
 down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',play:'M6 4l13 8-13 8z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',check:'M22 12a10 10 0 11-20 0 10 10 0 1120 0M7.5 12l3 3 6-6',
 active:'M22 12a10 10 0 11-20 0 10 10 0 1120 0M10 8l6 4-6 4z',close:'M6 6l12 12M18 6L6 18',
 restart:'M3 5v6h6 M3 11a9 9 0 119 10 9 9 0 01-7-3',
 spark:'M10 3q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9z M19 2v6m-3-3h6',chat:'M21 11a9 9 0 01-12 9l-6 1 1-6A9 9 0 1121 11z',
 pin:'M6 3h12v18l-6-4-6 4z',person:'M16 7a4 4 0 11-8 0 4 4 0 018 0M4 21a8 8 0 0116 0'
}
function icon(k){return `<svg class="i" viewBox="0 0 24 24" fill="${['play','pause'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`}
function orb(){return `<svg class="orb" aria-hidden="true" viewBox="0 0 64 64"><defs><radialGradient id="glow"><stop stop-color="#fff8de"/><stop offset=".65" stop-color="#ffa450"/><stop offset="1" stop-color="#f45a15"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#glow)"/>${Array.from({length:26},(_,i)=>`<ellipse cx="32" cy="32" rx="${10+i*.17}" ry="29.7" transform="rotate(${i*7} 32 32)" stroke="${i%2?'#fff8dd':'#bd3606'}" opacity=".78" stroke-width=".75" fill="none"/>`).join('')}<circle cx="32" cy="32" r="10" fill="#fff9df" opacity=".83"/></svg>`}
const lessons=[
{title:'Cómo leer el par EUR/USD',label:'Divisas',intro:'Identifica qué moneda estás midiendo y en qué unidad se expresa su precio.',chap:[['El par','EUR/USD compara el euro con el dólar de Estados Unidos. Aquí usamos precios ficticios.'],['Moneda base','EUR aparece primero. Una unidad de la moneda base equivale a un euro.'],['Cotización','USD aparece después. El precio indica cuántos dólares representa un euro.'],['Lectura','Si el precio marca 1.0846, un euro equivale a 1.0846 dólares en este ejemplo.']],q:'¿En qué moneda se expresa el precio de un euro en este par?',opts:['Euros','Dólares estadounidenses','Pesos mexicanos'],right:1,why:'La segunda moneda, USD, expresa el valor de una unidad de la primera, EUR.'},
{title:'Anatomía de una vela',label:'Gráficos',intro:'Localiza la apertura, el cierre y los extremos de una vela de cinco minutos.',chap:[['El periodo','Cada vela resume cinco minutos del ejercicio. Observa cómo cambia la última.'],['El cuerpo','El cuerpo une la apertura y el cierre. En esta gráfica, las velas turquesa cierran por encima de su apertura.'],['La mecha','La línea fina marca los extremos. El más alto puede quedar por encima del cuerpo.'],['El cierre','La última vela subió desde 1.0841 hasta un cierre de 1.0846. El máximo fue 1.0856.']],q:'En la última vela, ¿qué representa 1.0856?',opts:['La apertura','El cierre','El máximo'],right:2,why:'La punta de la mecha superior marca el máximo. El cierre de esta vela está en el borde superior del cuerpo.'},
{title:'¿Ruptura o falsa alarma?',label:'Práctica',intro:'Aprende a distinguir una ruptura de una falsa señal en el gráfico de EUR/USD.',chap:[['El nivel','Ubica la línea naranja en 1.0850. En este ejercicio la usaremos como resistencia.'],['La mecha','El precio llega a 1.0856. La vela sigue abierta y todavía puede retroceder.'],['El cierre','La vela termina en 1.0846, por debajo de la línea. Su máximo y su cierre cuentan historias diferentes.'],['La regla','En esta práctica solo validamos la ruptura si el cierre supera 1.0850. Aquí no se cumplió la condición.']],q:'¿Qué dato usamos para validar la ruptura en este ejercicio?',opts:['El color de la vela','El cierre frente al nivel','El máximo de la vela'],right:1,why:'El criterio del ejercicio compara el cierre con el nivel marcado.'},
{title:'La ruptura a la baja',label:'Soportes',intro:'Cambia el sentido de la comparación y evalúa un cierre por debajo del soporte.',chap:[['El soporte','La línea naranja está en 1.0830. Para este ejercicio la tratamos como soporte.'],['El mínimo','La mecha inferior llega a 1.0824. El periodo todavía está abierto.'],['El cierre','La vela recupera parte del movimiento y cierra en 1.0834, por encima del nivel.'],['La regla','Para confirmar una ruptura a la baja pedimos un cierre inferior a 1.0830. La mecha por sí sola no basta.']],q:'¿Qué cierre cumpliría la regla de ruptura a la baja de 1.0830?',opts:['1.0828','1.0830','1.0834'],right:0,why:'1.0828 es menor que 1.0830. El criterio pide un cierre estrictamente inferior.'},
{title:'Revisión de decisiones',label:'Bitácora',intro:'Contrasta tu razonamiento con el resultado y prepara una pregunta para tu mentor.',chap:[['La evidencia','Señala el máximo y el cierre sin mirar las velas que vendrán después.'],['Tu criterio','Antes de decidir, anota la condición que vas a evaluar. Aquí pedimos un cierre superior al nivel.'],['La decisión','Un cierre de 1.0846 queda por debajo de 1.0850. Registra la razón de tu respuesta.'],['La revisión','Si la siguiente vela sube, la anterior sigue teniendo el mismo cierre. Evalúa la decisión con la información disponible en ese momento.']],q:'La vela siguiente subió. ¿Cambió el cierre de la vela que analizaste?',opts:['Sí, ahora el cierre es mayor','No, el dato se conserva','Depende del volumen'],right:1,why:'El nuevo movimiento no cambia el cierre anterior. Revisa si aplicaste la regla con los datos disponibles al decidir.'}
]
const scenarios=[
{level:50,open:41,high:56,close:46,low:38,why:'El máximo fue 1.0856. El cierre de 1.0846 quedó por debajo de 1.0850. Por eso la ruptura no se confirmó.',tip:'Compara el borde superior del cuerpo turquesa con la línea naranja.'},
{level:50,open:42,high:62,close:57,low:40,why:'El cierre quedó en 1.0857, por encima de 1.0850. Este caso sí cumple el criterio del ejercicio.',tip:'Identifica el borde del cuerpo que corresponde al cierre y compáralo con la línea.'},
{level:50,open:43,high:58,close:50,low:39,why:'El cierre coincidió exactamente con 1.0850. Igualar el nivel es distinto de superarlo.',tip:'Piensa en la diferencia entre “mayor que” e “igual a”.'}
]
const choices=['Sí, se confirmó','No se confirmó','Faltan datos para decidir'];
const decision=i=>scenarios[i].close>scenarios[i].level?0:1;
const key='bullbear-campus-1', fresh=()=>({done:[0,1],current:2,history:[],note:'',time:[0,0,0,0,0],plan:''});
let state=fresh();
try{Object.assign(state,JSON.parse(localStorage.getItem(key))||{})}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
let view='home',idx=state.current,caseId=0,pick=null,quiz=null,playing=false,timer,seconds=0,toastTimer;
const screen=$('#screen'),modal=$('#modal'),demo='https://bullbear-academy-dev.vercel.app/';
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function notify(t){$('#notice').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#notice').textContent='',2800)}
function header(){
$('#header').innerHTML=`<div class="wrap top"><a href="./" class="brand" aria-label="Sitio de Bull & Bear Academy"><img src="bb-logo.png" alt="Bull & Bear Academy"></a>
<nav aria-label="Campus">${[['home','Mi campus'],['class','Aula'],['lab','Simulador'],['log','Bitácora']].map(([k,t])=>`<button data-act="${k}" ${view===k?'class="on" aria-current="page"':''}>${icon(k)}${t}</button>`).join('')}</nav>
<div class="user"><button class="switch" data-act="${view==='mentor'?'home':'mentor'}">${icon(view==='mentor'?'person':'mentor')}Vista ${view==='mentor'?'alumno':'mentor'}</button>
<button class="profile" data-act="profile" aria-expanded="false" aria-label="Menú de perfil"><span class="avatar">SV</span>${icon('down')}</button>
<div class="menu" hidden><strong>Sofía Vega</strong><p class="small">Perfil de demostración</p><hr style="border:0;border-top:1px solid #ddd"><a href="${demo}tienda/producto/forex-para-todos/" target="_blank" rel="noreferrer">Ver ficha del curso</a><button data-act="about">Acerca del campus</button><button data-act="reset">Reiniciar demo</button></div></div></div>`
}
function thumb(i){
const map=[[36,32,33,28,30,25,21,22,18,22,20,14,16,10],[34,12,20,31,19],[38,31,25,28,23,15,25,30,23,18,22,13],[9,14,11,18,24,21,26,35,26,32,33,38],[32,35,29,30,22,31,21,19,24,17,20,12,17]][i];
let a=map.length,b=82/(a-1);
return `<div class="thumb"><svg viewBox="0 0 96 56" aria-hidden="true"><path d="M0 14H96M0 28H96M0 42H96M24 0V56M48 0V56M72 0V56" stroke="#333" stroke-width=".65"/>${i===0||i===4?`<polyline points="${map.map((v,j)=>j*b+7+','+v).join(' ')}" fill="none" stroke="#ff8b52" stroke-width="1.8"/><path d="M7 41 Q24 ${i?17:42},52 ${i?34:18}T89 19" stroke="#c0c8d1" fill="none"/>`:map.slice(1).map((v,j)=>`<path d="M${10+b*j} ${Math.min(map[j],v)-5} V${Math.max(map[j],v)+5}" stroke="${map[j]>v?'#f1f1f1':'#ff762f'}"/><path d="M${10+b*j} ${map[j]} V${v}" stroke="${map[j]>v?'#f1f1f1':'#ff762f'}" stroke-width="${i===1?9:4}"/>`).join('')}${[2,3].includes(i)?`<path d="M0 ${i===2?18:30}h96" stroke="#ff762f" stroke-dasharray="4 2"/>`:''}</svg></div>`
}
function roadmap(){return `<div class="rows">${lessons.map((l,i)=>{
const done=state.done.includes(i),here=!done&&state.current===i;
return `<button data-act="lesson" data-id="${i}" class="row ${here?'current':''}">${thumb(i)}<span class="txt"><span class="meta">Lección ${pad(i+1)} <span>·</span> ${l.label}</span><strong>${l.title}</strong></span><span class="status ${done?'done':here?'here':''}">${done?'Completada':here?'En curso':''}${icon(done?'check':here?'active':'right')}</span></button>`
}).join('')}</div>`}
function progress(){return `<div class="progress"><div class="bar"><i style="width:${state.done.length*20}%"></i></div><b>${state.done.length*20}%</b><span class="hide">completado</span></div>`}
function guide(){return `<div class="flex">${orb()}<div><h3>Charly IA</h3><div class="small">Tutor virtual · Demo</div></div></div>`}
function suggestion(ico,txt,act){return `<button class="prompt" data-act="${act}">${icon(ico)}${txt}${icon('right')}</button>`}
function tutor(home=false){let last=(idx===2||home)&&state.history[0];return `<div class="card tutor">${guide()}<p>${last&&!last.ok?'Sofía, revisemos tu último intento. ¿Qué precio tomaste como referencia para decidir?':home?'Hola, Sofía. ¿Quieres repasar la diferencia entre una mecha y un cierre antes de practicar?':'Elige una duda y te mostraré el momento de la clase donde se explica.'}</p>${suggestion('spark',home?'Explícame con un ejemplo':'Resolver una duda','ask')}${suggestion(home?'lab':'class',home?'Probar el simulador':'Ver resumen de la clase',home?'lab':'summary')}</div>`}
function home(){
idx=state.current;const l=lessons[idx],last=state.done.length===5,hero=['Cómo leer|el par EUR/USD','Anatomía|de una vela','¿Ruptura o|falsa alarma?','La ruptura|a la baja','Revisión de|decisiones'][idx].split('|');
return `<section class="hero"><div class="wrap"><div class="tagline">Forex para todos <b>/</b><span>Lección ${pad(idx+1)} de 05</span></div><h1>${hero[0]}<em>${hero[1]}</em></h1><p>${l.intro}</p><div class="actions"><button class="cta" data-act="resume">${icon('play')}${last?'Repasar clase':'Continuar clase'}</button><button class="cta secondary" data-act="lab">${icon('lab')}Ir al simulador</button></div></div></section>
<section class="wrap grid"><div><div class="titleRow"><h2>Mi recorrido</h2>${progress()}</div>${roadmap()}</div>
<aside class="aside">${tutor(true)}<button class="card mentor" data-act="mentorInfo"><span class="portrait"></span><span style="text-align:left"><span class="small">Mentor de Forex</span><strong>Raúl Valdez</strong></span>${icon('right')}</button></aside></section>`
}
function chart(which=0,at=32,reverse=false,showLevel=true){
 const c=scenarios[which],data=[14,18,16,23,28,25,20,22,25,32,37,30,35,38,44,47,41,38,34,31,36,38,33,36,41,39,43,c.open];
 let live=at<16,now=live?(at<8?c.open:Math.round(c.open+(c.high-c.open)*Math.min(1,(at-8)/5))):c.close;
 const val=n=>reverse?80-n:n,Y=n=>Math.round(13+(70-val(n))*4.24),X=i=>23+i*21;
 const candles=data.slice(1).map((v,j)=>[data[j],v,Math.max(data[j],v)+(j*3%5)+1,Math.min(data[j],v)-(j*7%4)-1]);
 candles.push([c.open,now,live?now:c.high,c.low]);
 const mobile=matchMedia('(max-width:600px)').matches;
 let el=`<svg class="chart" viewBox="${mobile?'243 0 505 342':'0 0 748 342'}" role="img" aria-label="Gráfico simulado de velas de cinco minutos. Último precio ${px(val(now))}. ${showLevel?'Nivel '+px(val(c.level)):''}"><defs><linearGradient id="highlight" x2="0" y2="1"><stop stop-color="#ff762f" stop-opacity=".14"/><stop offset="1" stop-color="#ff762f" stop-opacity="0"/></linearGradient></defs>`;
 for(let n=10;n<71;n+=10){const y=Y(n),special=n===c.level&&showLevel;el+=`<path d="M6 ${y}H645" stroke="${special?'#fb823f':'#303133'}" stroke-dasharray="${special?'6 5':'none'}"/>${special?`<rect x="650" y="${y-14}" width="91" height="28" rx="4" fill="#54321f"/>`:''}<text class="${special?'orange':''}" x="695" y="${y+5}" text-anchor="middle">${px(val(n))}</text>`}
 for(let i=mobile?12:0;i<=24;i+=6){const x=X(i);el+=`<path d="M${x} 13V299" stroke="#2b2c2e" stroke-dasharray="2 5"/><text x="${i===0?26:i===12&&mobile?271:x}" y="332" text-anchor="middle">${pad(9+Math.floor(i/12))}:${pad(i%12*5)}</text>`}
 el+=`<rect x="${X(27)-16}" y="14" width="32" height="290" fill="url(#highlight)"/>`
 candles.forEach(([o,v,h,l],i)=>{
 const x=X(i),color=val(v)>=val(o)?'#65cbb5':'#ea796b';
 el+=`<g stroke="${color}"><path d="M${x} ${Y(h)}V${Y(l)}" stroke-width="1.8"/><rect x="${x-5.5}" y="${Math.min(Y(o),Y(v))}" width="11" height="${Math.max(Math.abs(Y(v)-Y(o)),1)}" fill="${color}" rx=".8"/></g>`
 })
 const y=Y(now),x=X(27);const label=live?'En curso':'Cierre';
 el+=`<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#151515" stroke-width="2"/><path d="M${x} ${y} L${x-32} ${reverse?269:27} H${x-53}" stroke="#ddd" fill="none"/><rect x="${x-233}" y="${reverse?253:11}" width="180" height="32" rx="6" fill="#383a3b"/><text x="${x-143}" y="${reverse?275:33}" text-anchor="middle" class="val">${label} ${px(val(now))}</text>`
 if(showLevel)el+=`<rect x="${mobile?248:6}" y="${Y(c.level)-29}" width="146" height="26" rx="4" fill="#211f1d"/><text x="${mobile?256:14}" y="${Y(c.level)-9}" class="orange">${reverse?'Soporte':'Resistencia'}</text>`;
 return el+'</svg>'
}
function mediahead(){return `<div class="media-top">${icon('lab')}<strong>EUR/USD</strong><span class="chip">5 min</span><span class="r">Datos simulados</span></div>`}
function title(label,t,rest=''){return `<div class="titleRow"><div><span class="over">${label}</span><h1>${t}</h1></div>${rest}</div>`}
function answers(arr,act){return arr.map((x,i)=>`<button class="answer" data-act="${act}" data-id="${i}"><span>${'ABC'[i]}</span>${x}</button>`).join('')}
function studyCard(){let l=lessons[idx];
 if(idx===2)return `<div class="card study"><div class="over">Actividad de la clase</div><h3>¿Cómo decidirías tú?</h3><p>Resuelve tres casos de EUR/USD y compara tu lectura con la regla de la lección.</p><button class="cta" data-act="lab">${icon('lab')}Iniciar práctica</button></div>`
 return `<div class="card answerbox"><div class="over">Comprueba lo aprendido</div><h3>${l.q}</h3>${quiz===null?answers(l.opts,'quiz'):`<p><b class="${quiz===l.right?'ok':''}">${quiz===l.right?'Correcto.':'Revisa tu respuesta.'}</b> ${l.why}</p><button class="cta" data-act="${quiz===l.right?(idx===4?'log':'nextlesson'):'retryquiz'}">${quiz===l.right?(idx===4?'Abrir mi bitácora':'Siguiente lección'):'Volver a intentar'}</button>`}</div>`}
function classroom(){let l=lessons[idx];return `<section class="wrap studio">${title('Forex para todos &nbsp; / &nbsp; Lección '+pad(idx+1)+' de 05',l.title,`<button class="lessonselect" data-act="temario">${icon('list')}Temario</button>`)}
<div class="grid"><div><section class="feature">${mediahead()}<div id="graphic"></div><div class="caption" id="caption"></div>
<div class="player"><button id="play" data-act="play" aria-label="Reproducir">${icon('play')}</button><span id="elapsed">00:00</span><input aria-label="Tiempo de la clase" id="range" type="range" min="0" max="32" step="0.1" value="0"><span class="r">00:32</span><button data-act="rewind" aria-label="Reiniciar clase">${icon('restart')}</button></div></section><div class="chapters">${l.chap.map(([t],i)=>`<button data-act="seek" data-id="${i}"><span>${clock(i*8)}</span> ${t}</button>`).join('')}</div>
<p class="notice">Clase visual con texto en pantalla · Selecciona un capítulo para repasar a tu ritmo.</p></div>
<aside class="aside"><div id="activity">${studyCard()}</div>${tutor()}</aside></div></section>`}
function stop(){playing=false;clearInterval(timer);if($('#play')){$('#play').setAttribute('aria-label','Reproducir');$('#play').innerHTML=icon('play')}}
function paint(){
 if(view!=='class')return;const n=Math.min(3,Math.floor(seconds/8)),[t,p]=lessons[idx].chap[n];
 $('#graphic').innerHTML=chart(0,seconds,idx===3,idx>=2);$('#elapsed').textContent=clock(seconds);$('#range').value=seconds;
 $('#caption').innerHTML=`<b>${t}</b><p>${p}</p>`;
 document.querySelectorAll('.chapters button').forEach((b,i)=>b.classList.toggle('on',i===n));
 state.time[idx]=Math.floor(seconds);if(seconds>=32)stop();save()
}
function start(){
 if(playing){stop();return}
 if(seconds>=32)seconds=0;
 playing=true;$('#play').innerHTML=icon('pause');$('#play').setAttribute('aria-label','Pausar');let then=performance.now();paint()
 timer=setInterval(()=>{const now=performance.now();seconds=Math.min(32,seconds+(now-then)/1000);then=now;paint()},200)
}
function gradeText(i,ans){const c=scenarios[i];if(ans===2)return `La vela ya cerró y tenemos los dos datos necesarios. Compara el cierre de ${px(c.close)} con la resistencia de ${px(c.level)}.`;return c.why}
function practice(){
 let c=scenarios[caseId],graded=pick!==null,correct=pick===decision(caseId),mastered=state.done.includes(2);
 let controls=`<div class="toggle" aria-label="Selecciona un caso">${scenarios.map((s,i)=>`<button aria-label="Caso ${i+1}" class="${i===caseId?'on':''} ${state.history.some(x=>x.i===i&&x.ok)?'checked':''}" data-act="case" data-id="${i}">${i+1}</button>`).join('')}</div>`;
 return `<section class="studio wrap">${title('Simulador &nbsp; / &nbsp; Caso '+(caseId+1)+' de 3','¿Se confirmó la ruptura?',controls)}
 <div class="grid"><div><section class="feature">${mediahead()}${chart(caseId)}<div class="data">${[['Resistencia',c.level],['Máximo',c.high],['Cierre',c.close]].map(([name,n])=>`<div><span>${name}</span><b>${px(n)}</b></div>`).join('')}</div></section>
 <div class="card rule"><div class="over">Regla de la práctica</div><p>En estos tres casos, la ruptura solo se confirma si la vela <strong>cierra por encima de 1.0850</strong>. Evalúa la última vela sin anticipar la siguiente.</p></div></div>
 <aside class="aside">${graded?`<div class="card tutor review" aria-live="polite">${guide()}<div class="over ${correct?'ok':''}">${correct?'Respuesta correcta':'Revisa tu lectura'}</div><h3>${correct?'Aplicaste la regla.':pick===2?'Ya tienes los dos datos.':caseId===2?'El cierre está justo en el nivel.':caseId===1?'El cierre sí superó la línea.':'Fíjate en el cierre.'}</h3><p class="tutor-text">${gradeText(caseId,pick)}</p><div class="small">Tu elección &nbsp;·&nbsp; ${choices[pick]}</div><button class="cta" data-act="${!correct?'retry':mastered?'log':'nextcase'}">${!correct?'Volver a intentar':mastered?'Ver mi bitácora':'Siguiente caso'}</button>
 <button class="secondaryAction" data-act="review">Repasar el cierre · 00:16</button></div>
 <div class="card study"><h3>${mastered?'Lección completada':'Bitácora de práctica'}</h3><p>${new Set(state.history.filter(x=>x.ok).map(x=>x.i)).size} de 3 casos resueltos. Tu intento quedó registrado.</p><button class="secondaryAction" data-act="${mastered?'fourth':'log'}">${mastered?'Abrir lección 04':'Revisar mis intentos'}</button></div>`:`<div class="card answerbox"><span class="over">Tu decisión</span><h3>¿La última vela cumple la regla?</h3><p>Observa la mecha y el cuerpo antes de elegir.</p>${answers(choices,'answer')}<p class="small">Cada intento se guarda en tu bitácora.</p></div>
 <div class="card tutor">${guide()}<p>¿Te cuesta distinguir entre el máximo y el cierre?</p>${suggestion('spark','Dame una pista','hint')}</div>`}</aside></div></section>`
}
function journal(mentor=false){
 const hist=state.history,total=hist.length,firsts=[...new Map(hist.map(x=>[x.i,x])).values()],wrong=hist.find(x=>!x.ok);
 const focus=wrong?(wrong.a===2?'Datos de una vela cerrada':wrong.i===2?'Cierre igual al nivel':'Máximo y cierre'):'Criterio de confirmación';
 const question=wrong?(wrong.a===2?'¿Qué dos datos bastan para comparar el cierre con el nivel?':wrong.i===2?'Si el precio cierra justo en la línea, ¿qué condición queda pendiente?':'¿Dónde termina el cuerpo de la vela y qué representa la punta de la mecha?'):'¿Qué dato anotarías antes de ver la siguiente vela?';
 return `<section class="studio wrap journal ${mentor?'mentorpage':''}">${title(mentor?'Vista mentor &nbsp; / &nbsp; Perfil de demostración':'Mi campus &nbsp; / &nbsp; Forex para todos',mentor?'Sofía Vega':'Mi bitácora',`<button class="lessonselect" data-act="${mentor?'log':'lab'}">${icon(mentor?'log':'lab')}${mentor?'Vista del alumno':'Practicar'}</button>`)}
 <div class="stats">${[['Lecciones',state.done.length+' / 5'],['Intentos',total],['Aciertos al primer intento',firsts.filter(x=>x.ok).length+' / '+firsts.length]].map(([k,v])=>`<div class="card"><span class="small">${k}</span><span class="serif">${v}</span></div>`).join('')}</div>
 <div class="grid"><div class="card"><h2>${mentor?'Decisiones de la alumna':'Mis decisiones'}</h2>${!total?`<div class="empty">Aquí aparecerán los casos resueltos en el simulador.<button class="cta" data-act="lab">Iniciar primer caso</button></div>`:hist.map((x,j)=>`<article><div class="inline"><h3>Caso ${x.i+1} &nbsp;·&nbsp; ${choices[x.a]}</h3><span class="pill ${x.ok?'ok':''}">${x.ok?'Correcto':'Para repasar'}</span></div><div class="small">Intento ${total-j} &nbsp;·&nbsp; EUR/USD &nbsp;·&nbsp; Cierre ${px(scenarios[x.i].close)}</div><p>${gradeText(x.i,x.a)}</p><button style="margin-top:9px;text-align:left" class="secondaryAction" data-act="case" data-id="${x.i}">Repetir caso ${x.i+1}</button></article>`).join('')}</div>
 <aside class="aside"><div class="card tutor">${guide()}<span class="over" style="margin-top:21px">${mentor?'Sugerencia de tutoría':'Para la próxima sesión'}</span><h3>${focus}</h3><p>${question}</p>${suggestion('active','Repasar el cierre · 00:16','review')}</div>
 ${mentor?`<div class="card"><h3>Pregunta de Sofía</h3><p class="note">${escapeHTML(state.note)||'Aún no hay una pregunta guardada.'}</p></div>`:''}
 <div class="card"><h3><label for="notes">${mentor?'Actividad para Sofía':'Mi pregunta para el mentor'}</label></h3><textarea id="notes" maxlength="700" placeholder="${mentor?'Escribe una actividad de repaso…':'¿Qué quieres revisar en la próxima clase?'}">${escapeHTML(mentor?state.plan:state.note)}</textarea><button class="cta dark" data-act="saveNote">Guardar ${mentor?'actividad':'pregunta'}</button><p class="small">Visible en ambas vistas de esta demo. Se guarda en este navegador.</p></div>
 ${!mentor&&state.plan?`<div class="card"><h3>Actividad de tu mentor</h3><p class="note">${escapeHTML(state.plan)}</p></div>`:''}</aside></div></section>`
}
function go(to,scroll=true){
 stop();if(modal.open)modal.close();view=to;header();
 screen.innerHTML=to==='home'?home():to==='class'?classroom():to==='lab'?practice():journal(to==='mentor');
 if(view==='class')paint();if(scroll)window.scrollTo(0,0)
}
function visit(i,at=null,autoplay=false){
 idx=i;quiz=null;seconds=at===null?state.time[i]:at;
 if(!state.done.includes(idx))state.current=idx;save();
 go('class');if(autoplay)start()
}
function finish(i){
 if(!state.done.includes(i))state.done.push(i);
 if(state.current===i){const next=[0,1,2,3,4].find(n=>!state.done.includes(n));state.current=next??4}save()
}
function simulate(i){caseId=i;pick=null;go('lab')}
function nextCase(){const i=scenarios.findIndex((s,i)=>!state.history.some(x=>x.i===i&&x.ok));return i<0?0:i}
function popup(body){
 stop();modal.innerHTML=`<button class="close" aria-label="Cerrar" data-act="close">${icon('close')}</button><div class="dialogBody">${body}</div>`;
 if(!modal.open)modal.showModal();
}
function answerGuide(n){
 const lesson=lessons[idx];let [topic,text]=lesson.chap[n];
 popup(`<div class="tutor">${guide()}<p><strong>${topic}</strong><br>${text}</p>${suggestion('active','Ver la explicación · '+clock(n*8),'link'+n)}${suggestion('chat','Elegir otra pregunta','ask')}</div>`)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]'),action=b?.dataset.act,id=Number(b?.dataset.id);
 if(action!=='profile'){$('.menu').hidden=true;$('.profile').setAttribute('aria-expanded','false')}
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
 if(!b)return;
 switch(action){
 case 'home':case 'mentor':case 'log':go(action);break;
 case 'profile':$('.menu').hidden=!$('.menu').hidden;$('.profile').setAttribute('aria-expanded',String(!$('.menu').hidden));break;
 case 'class':visit(state.current);break;
 case 'resume':visit(state.current,null,true);break;
 case 'lesson':visit(id,0);break;
 case 'lab':simulate(nextCase());break;
 case 'case':simulate(id);break;
 case 'nextcase':simulate(nextCase());break;
 case 'retry':simulate(caseId);break;
 case 'fourth':visit(3,0);break;
 case 'answer':{
 if(pick!==null)return;
 pick=id;const ok=decision(caseId)===pick;
 state.history.unshift({i:caseId,a:pick,ok});
 if(scenarios.every((_,i)=>state.history.some(x=>x.i===i&&x.ok)))finish(2);
 save();go('lab',false);if(matchMedia('(max-width:800px)').matches)$('.review').scrollIntoView({block:'center'});break}
 case 'play':start();break;
 case 'rewind':stop();seconds=0;paint();break;
 case 'seek':stop();seconds=id*8;paint();break;
 case 'review':visit(2,16);break;
 case 'temario':popup(`<h2>Forex para todos</h2>${progress()}${roadmap()}`);break;
 case 'quiz':quiz=id;stop();if(quiz===lessons[idx].right)finish(idx);$('#activity').innerHTML=studyCard();break;
 case 'retryquiz':quiz=null;$('#activity').innerHTML=studyCard();break;
 case 'nextlesson':visit(Math.min(idx+1,4),0);break;
 case 'saveNote':state[view==='mentor'?'plan':'note']=$('#notes').value.trim();save();notify(view==='mentor'?'Actividad guardada en la demo':'Pregunta guardada en la demo');break;
 case 'ask':{
 if(view==='home')idx=2;
 const questions=[['¿Qué indica EUR?','¿Qué significa USD?','¿Cómo leo el precio?'],['¿Qué indica el cuerpo?','¿Qué es una mecha?','¿Dónde está el cierre?'],['¿Por qué importa la mecha?','¿Cómo identifico el cierre?','¿Qué pasa si solo cruza la mecha?'],['¿Dónde está el mínimo?','¿Cuánto marcó el cierre?','¿Cuándo se cumple la regla?'],['¿Qué debo anotar?','¿Cómo justifico mi decisión?','¿Qué cambia con la siguiente vela?']][idx];
 popup(`<div class="tutor">${guide()}<p>${idx===2?'Imagina que el precio alcanza 1.0856 y termina en 1.0846. ¿Qué parte quieres revisar?':lessons[idx].intro}</p>${questions.map((q,i)=>suggestion('chat',q,'q'+(i+1))).join('')}<div class="small" style="margin-top:14px">Respuestas de muestra basadas en la lección.</div></div>`);break}
 case 'q1':case 'q2':case 'q3':answerGuide(Number(action.at(-1)));break;
 case 'link1':case 'link2':case 'link3':visit(idx,Number(action.at(-1))*8,true);break;
 case 'summary':popup(`<h2>${lessons[idx].title}</h2>${lessons[idx].chap.map(([t,p])=>`<p><strong>${t}.</strong> ${p}</p>`).join('')}<button class="cta dark" data-act="close">Volver a clase</button>`);break;
 case 'hint':popup(`<div class="tutor">${guide()}<p>${scenarios[caseId].tip}</p><button class="cta dark" data-act="close">Volver al gráfico</button></div>`);break;
 case 'mentorInfo':popup(`<h2>Mentoría de Forex</h2><p>El curso Forex para todos aparece en el catálogo de la academia con Raúl Valdez como mentor.</p><p>En la bitácora puedes guardar una duda y revisar la actividad que propone el mentor en esta demo.</p>${suggestion('log','Abrir mi bitácora','log')}<a class="prompt" style="margin-top:10px" href="${demo}tienda/producto/forex-para-todos/" rel="noreferrer" target="_blank">${icon('class')}Ver ficha de Forex para todos</a>`);break;
 case 'about':popup('<h2>Campus de demostración</h2><p>Esta propuesta muestra un módulo ilustrativo de Forex para todos. Las clases, los precios de mercado y el perfil de la alumna son ficticios. Charly IA usa respuestas preparadas.</p><p>La actividad se guarda en este navegador. No se envían mensajes, no hay operaciones reales y la práctica no constituye una recomendación de inversión.</p><button class="cta dark" data-act="close">Entendido</button>');break;
 case 'reset':popup('<h2>¿Reiniciar la demo?</h2><p>Se borrarán los intentos y las notas locales de este prototipo. Volverás a la lección 03.</p><div class="actions"><button class="cta dark" data-act="confirm">Reiniciar</button><button class="cta outline" data-act="close">Cancelar</button></div>');break;
 case 'confirm':state=fresh();idx=2;caseId=0;pick=null;quiz=null;save();go('home');break;
 case 'close':modal.close();break
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('.menu').hidden=true;$('.profile').setAttribute('aria-expanded','false')}});
document.addEventListener('input',e=>{if(e.target.id==='range'){stop();seconds=+e.target.value;paint()}});
document.addEventListener('change',e=>{if(e.target.id==='notes'){state[view==='mentor'?'plan':'note']=e.target.value.trim();save()}});
matchMedia('(max-width:600px)').addEventListener('change',()=>{if(view==='class')paint();if(view==='lab')document.querySelector('.chart').outerHTML=chart(caseId)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
go('home');
