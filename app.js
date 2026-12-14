const samples=[{"raw":"T021000021T 00341234U 1088","groups":["021000021","00341234","1088"],"status":"review","layout":"US","routingNumber":"021000021","routingChecksumValid":true,"accountNumber":"00341234","chequeNumber":"1088","checkType":"USACheck","layoutSource":"inferred"},{"raw":"U243UT00005D123T 123D456D7U","groups":["243","00005","123","123","456","7"],"status":"review","layout":"CA","chequeNumber":"243","branchNumber":"00005","institutionNumber":"123","transitNumber":"00005-123","accountNumber":"123-456-7","checkType":"CANCheck","layoutSource":"inferred"},{"raw":"U013456U 600028013T 000032U 10","groups":["013456","600028013","000032","10"],"status":"review","layout":"IN","chequeNumber":"013456","micrCode":"600028013","cityCode":"600","bankCode":"028","branchCode":"013","accountField":"000032","transactionCode":"10","checkType":"INDCheck","layoutSource":"inferred"}];
const $=s=>document.querySelector(s);
const paths={
 speaker:"M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
 external:"M6 18 18 6M6 6h12v12",right:"m9 6 6 6-6 6",arrow:"M3 12h18m-7-7 7 7-7 7",
 menu:"M3 6h18M3 12h18M3 18h18",play:"M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z",
 check:"M4 12l5 5L20 6",chip:"M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
 phone:"M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2",
 globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
 code:"m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",replay:"M3 10a9 9 0 1 1 2 8M3 4v6h6",
 copy:"M9 9h12v12H9ZM5 15H3V3h12v2",download:"M12 2v13m-6-6 6 6 6-6M3 16v5h18v-5",
 github:"M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.3 1.8 1.3 1.1 1.9 2.8 1.4 3.6 1.1.1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.9.2 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .5"
};
document.querySelectorAll('[data-i]').forEach(el=>{
 const k=el.dataset.i;
 el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke-linejoin="round" stroke-linecap="round" '+(['play','github'].includes(k)?'fill="currentColor"':'stroke="currentColor" stroke-width="'+(k==='check'?3:1.85)+'" fill="none"')+'><path d="'+paths[k]+'"/></svg>';
});
// Contour lines follow the same ridges, like engraved banknote printing.
let seed=154;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
let art='';
for(let j=0;j<4;j++){
 const points=Array.from({length:141},(_,i)=>{
  const x=180+i*3;
  const height=92+j*29+Math.sin(i*.049+j*3)*24+Math.cos(i*.185+j)*7+Math.sin(i*.52)*2+rand()*6;
  return [x,Math.round(height+(600-x)*.146)];
 });
 const trace=points.map(p=>p.join(',')).join(' ');
 art+='<polygon points="'+trace+' 600,216 180,216" fill="#faf1db"/>';
 for(let k=0;k<34;k++){
  const d=points.map(([x,y],i)=>x+','+Math.round(y+k*2.7+Math.sin(k*.17+i*.05)*k*.41)).join(' ');
  art+='<polyline points="'+d+'" stroke="'+['#ac7157','#905443','#704836','#442b22'][j]+'" fill="none" stroke-width="'+(.8+j*.22)+'"/>';
 }
}
$('#mountains').innerHTML=art;
const root=document.documentElement;
// A manual choice lasts until the next system appearance change or reload.
const systemTheme=window.matchMedia('(prefers-color-scheme: light)');
const themeButton=$('#theme-toggle');
function applyTheme(light){
 root.classList.toggle('light',light);
 const label=light?'Switch to dark mode':'Switch to light mode';
 themeButton.title=label;
 themeButton.setAttribute('aria-label',label);
 $('meta[name="theme-color"]').content=light?'#fffdf9':'#101011';
}
applyTheme(systemTheme.matches);
systemTheme.addEventListener('change',event=>applyTheme(event.matches));
themeButton.onclick=()=>applyTheme(!root.classList.contains('light'));
const scrub=$('#scrub'), stage=$('.stage'), scene=$('.scene');
const heroFields=[['Routing number',samples[0].routingNumber],['Account number',samples[0].accountNumber],['Cheque number',samples[0].chequeNumber]];
for(const [i,group] of samples[0].raw.split(' ').entries()){
 const run=document.createElement('div');
 for(const c of group){
  const glyph=document.createElement('img');
  glyph.src='font/'+c+'.svg';glyph.alt='';run.append(glyph);
 }
 $('.digits').append(run);
}
let field=-1,frame,phase=0,previous=0;
function position(x){
 scene.style.setProperty('--x',x+'%');
 $('#percent').value=String(Math.round(x)).padStart(2,'0')+'%';
 const next=x<41?0:x<80?1:2;
 if(next===field)return;
 field=next;
 const [name,value]=heroFields[field];
 $('.pin span').textContent=name;
 $('.pin strong').textContent=value;
 $('.pin').style.left=['23%','60%','81%'][field];
 scrub.setAttribute('aria-valuetext',name+' '+value);
 [...$('.digits').children].forEach((el,i)=>el.classList.toggle('active',field===i));
}
function tick(t){
 phase+=Math.min(50,t-previous)*.00049;
 previous=t;
 const x=50-49*Math.cos(phase);
 scrub.value=x;position(x);
 frame=requestAnimationFrame(tick);
}
function motion(paused,manual=false){
 cancelAnimationFrame(frame);
 if(!manual)root.classList.toggle('paused',paused);
 if(!manual)root.classList.toggle('allowed',!paused);
 scene.classList.toggle('still',paused);
 const label=paused?'Play motion':'Pause motion';
 $('#motion').setAttribute('aria-label',label);
 $('#motion').title=label;
 $('#motion').innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="'+(paused?'M4 2L14 8 4 14Z':'M3 2h4v12H3zM10 2h4v12h-4z')+'"/></svg>';
 if(!paused)frame=requestAnimationFrame(tick);
}
position(45);
motion(matchMedia('(prefers-reduced-motion: reduce)').matches);
$('#motion').onclick=()=>{
 const play=scene.classList.contains('still');
 motion(!play);
 cue(play?'play':'pause');
};
scrub.onpointerdown=()=>motion(true,true);
scrub.oninput=()=>{
 motion(true,true);
 const old=field;
 position(+scrub.value);
 if(old!==field)cue('field',field);
 else cue('tick',+scrub.value);
 phase=Math.acos(Math.max(-1,Math.min(1,(50-scrub.value)/49)));
};
scene.onpointermove=e=>{
 if(scene.classList.contains('still')||e.pointerType!=='mouse')return;
 const r=scene.getBoundingClientRect();
 stage.style.transform='rotateX('+(0.5-(e.clientY-r.top)/r.height)*14+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*16+'deg)';
};
scene.onpointerleave=()=>stage.style.transform='';
function menu(open){
 $('#links').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
$('#links').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// One local audio bus for both controls. Only a user gesture can enable it.
let audio,volume,enabled=false,lastTick=-1,noise;
const switches=[$('#audio-toggle'),$('#sound')];
function cue(type,index=0){
 if(!enabled||document.hidden||audio.state!=='running')return;
 const now=audio.currentTime;
 if(type==='tick'&&now-lastTick<.085)return;
 if(type==='tick'||type==='field')lastTick=now;
 const pitch=[440,554,659][index];
 const notes={
  enable:[[440,440,0,.22],[659,659,.09,.28]],
  tick:[[560+index*6,310,0,.045,.021]],
  field:[[pitch,pitch,0,.15],[pitch*2,pitch*2,0,.085,.015]],
  play:[[300,600,0,.14]],
  pause:[[510,255,0,.1]],
  profile:[[350,245,0,.07],[740,740,.035,.095,.028]],
  scan:[[185,510,0,.6,.038],[370,1020,.025,.46,.014]],
  detected:[[659,659,0,.25],[988,988,.1,.36],[1318,1318,.11,.28,.016]],
  copy:[[830,1046,0,.09],[1318,1318,.055,.11,.025]]
 };
 if(type==='scan'){
  // Sweep filtered noise under the scan line, fading out before detection.
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();
  src.buffer=noise;filter.type='bandpass';filter.Q.value=2;
  filter.frequency.setValueAtTime(380,now);
  filter.frequency.exponentialRampToValueAtTime(3200,now+1.1);
  gain.gain.setValueAtTime(0,now);
  gain.gain.linearRampToValueAtTime(.072,now+.3);
  gain.gain.linearRampToValueAtTime(0,now+1.18);
  src.connect(filter).connect(gain).connect(volume);
  src.start(now);
 }
 for(const [start,end,delay,duration,level=.06] of notes[type]){
  const osc=audio.createOscillator(),env=audio.createGain(),t=now+delay;
  osc.frequency.setValueAtTime(start,t);
  osc.frequency.exponentialRampToValueAtTime(end,t+duration);
  env.gain.setValueAtTime(0,t);
  env.gain.linearRampToValueAtTime(level,t+.007);
  env.gain.exponentialRampToValueAtTime(.0001,t+duration);
  osc.connect(env).connect(volume);
  osc.start(t);osc.stop(t+duration);
 }
}
async function toggleSound(){
 switches.forEach(b=>b.disabled=true);
 try{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)();
   volume=audio.createGain();
   volume.connect(audio.destination);
   noise=audio.createBuffer(1,Math.ceil(audio.sampleRate*1.2),audio.sampleRate);
   const values=noise.getChannelData(0);
   for(let i=0;i<values.length;i++)values[i]=Math.random()*2-1;
  }
  if(!enabled)await audio.resume();
  enabled=!enabled;
  volume.gain.setTargetAtTime(enabled?1:0,audio.currentTime,.006);
  switches.forEach(b=>{
   b.setAttribute('aria-pressed',String(enabled));
   b.querySelector('span').textContent=enabled?'Sound on':'Sound off';
   b.disabled=false;
  });
  if(enabled)cue('enable');
 }catch{
  switches.forEach(b=>b.querySelector('span').textContent='Unavailable');
 }
}
switches.forEach(b=>b.onclick=toggleSound);

function renderJSON(data){
 const output=$('#output');
 output.replaceChildren();
 const lines=JSON.stringify(data,null,2).split('\n');
 lines.forEach((line,i)=>{
  const row=document.createElement('span');
  row.className='line';
  row.dataset.line=i+1;row.style.setProperty('--n',i);
  const tokens=line.match(/"(?:\\.|[^"\\])*"|true|false|null|[{}\[\]]|[\s,:]+|-?[\d.eE+-]+/g);
  tokens.forEach((token,j)=>{
   const part=document.createElement('span');
   part.textContent=token;
   if(token.startsWith('"'))part.className=tokens[j+1]?.startsWith(':')?'key':'str';
   else if(/[{}]/.test(token))part.className='brace';
   else if(/[\[\]]/.test(token))part.className='array';
   else if(/^(true|false|null)$/.test(token))part.className='literal';
   else if(/\d/.test(token))part.className='number';
   row.append(part);
  });
  output.append(row);
  if(i<lines.length-1)output.append('\n');
 });
}
let current=0,timer;
const tabs=[...document.querySelectorAll('#tabs button')];
function scan(index){
 current=index;
 clearTimeout(timer);
 const data=samples[index],panel=$('.console');
 tabs.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
 $('#sample').src=data.layout+'.png';
 $('#sample').alt='Fictional cheque from '+tabs[index].textContent;
 renderJSON(data);
 const fields=$('#fields');
 fields.replaceChildren();
 const keys=[data.routingNumber?'routingNumber':data.micrCode?'micrCode':'transitNumber',data.accountField?'accountField':'accountNumber','chequeNumber'];
 keys.forEach(key=>{
  const b=document.createElement('button');
  const label=key.replace(/([A-Z])/g,' $1').toLowerCase();
  b.innerHTML='<span>'+label+'</span><strong>'+data[key]+'</strong>';
  b.setAttribute('aria-pressed','false');
  b.onclick=()=>{
   cue("field",keys.indexOf(key));
   const selected=b.getAttribute('aria-pressed')!=='true';
   for(const el of fields.children)el.setAttribute('aria-pressed',selected&&el===b);
   for(const line of document.querySelectorAll('#output .line')){
    const match=selected&&line.textContent.includes('"'+key+'"');
    line.classList.toggle('highlight',match);
    if(match&&matchMedia('(max-width:800px)').matches)line.scrollIntoView({block:'center'});
   }
  };
  fields.append(b);
 });
 cue("scan");
 panel.classList.remove('running');
 void panel.offsetHeight;
 panel.classList.add('running');
 $('#status').textContent='Scanning sample…';
 timer=setTimeout(()=>{
  panel.classList.remove('running');
  cue('detected');
  $('#status').textContent='✓ MICR detected · '+data.layout;
 },root.classList.contains('paused')?0:1350);
}
tabs.forEach((b,i)=>b.onclick=()=>scan(i));
$('#replay').onclick=()=>scan(current);
const observer=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.classList.add('reveal');
  if(target.matches('.console'))scan(current);
  observer.unobserve(target);
 }
},{threshold:.15});
document.querySelectorAll('.heading,.console,.grid,#start .wrap').forEach(el=>observer.observe(el));
$('#try').onclick=()=>{observer.unobserve($('.console'));setTimeout(()=>scan(current),350)};
const countries=[
 ['US','United States','USA','Routing number, ABA checksum result, account number and cheque number.'],
 ['CA','Canada','CAN','Branch, institution and transit numbers, plus account and cheque numbers. Leading zeroes are preserved.'],
 ['IN','India','IND','Nine-digit MICR code with city, bank and branch codes, transaction code and optional encoded amount.'],
 ['FR','France','FRA','CMC-7 cheque number, bank zone and account zone. Use a straight, high-contrast image with groups of 7, 12 and 12 digits.'],
 ['AU','Australia','AUS','Cheque number, six-digit BSB, account number and optional transaction code.'],
 ['IL','Israel','ISR','Cheque number, two-digit bank code, three-digit branch code and account number.'],
 ['KW','Kuwait','KWT','Cheque number, sort code and account number, in that order. Bank layouts can vary.'],
 ['AE','UAE','UAE','Cheque number, sort code and account number, in that order. Bank layouts can vary.']
];
countries.forEach(([code,name,key,description],i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span>'+code+'</span>'+name;
 $('#countries').append(b);
 b.onclick=()=>{
  cue('profile');
  for(const el of $('#countries').children)el.setAttribute('aria-pressed',el===b);
  $('#profile').innerHTML='<code>'+(i<3?'Auto detection':i===3?'Experimental · Auto detection':'Experimental · Select explicitly')+'</code><h3>'+key+'Check</h3><p>'+description+(i>=3?' Results are marked partial.':'')+'</p><pre>await scanMICR(uri, &apos;'+key+'Check&apos;)</pre>';
  $('#profile').classList.remove('reveal');void b.offsetWidth;$('#profile').classList.add('reveal');
 };
});
$('#countries button').click();
document.querySelectorAll('[data-copy]').forEach(b=>{
 const original=b.innerHTML;
 let reset;
 b.onclick=async()=>{
  const el=$('#'+b.dataset.copy);
  try{await navigator.clipboard.writeText(el.textContent);b.textContent='Copied ✓';cue('copy')}
  catch{const range=document.createRange();range.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(range);b.textContent='Selected for copy'}
  clearTimeout(reset);reset=setTimeout(()=>b.innerHTML=original,1600);
 };
});
