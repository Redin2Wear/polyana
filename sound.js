// Музыка и звуки генерируются кодом, без файлов
let ctx=null, muted=false, night=false, step=0, nextNote=0;
function startAudio(){
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC)return;
  if(!ctx){ctx=new AC(); nextNote=ctx.currentTime; setInterval(music,100); setInterval(crackle,170)}
  ctx.resume();
}
function tone(freq,at,len,type='triangle',vol=.1){
  if(!ctx||muted)return;
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.type=type; o.frequency.value=freq;
  g.gain.setValueAtTime(.001,at); g.gain.exponentialRampToValueAtTime(vol,at+.015); g.gain.exponentialRampToValueAtTime(.001,at+len);
  o.connect(g).connect(ctx.destination); o.start(at); o.stop(at+len+.02);
}
const hz=n=>440*Math.pow(2,(n-69)/12);
// день: гитарный перебор C - G - Am - F
const DAY=[[48,55,60,64],[43,55,59,62],[45,52,57,60],[41,53,57,60]];
// ночь: сказочные колокольчики
const NIGHT=[[69,76,81,84],[65,72,77,81],[72,76,79,84],[67,71,74,79]];
function music(){
  if(!ctx)return;
  if(muted||nextNote<ctx.currentTime)nextNote=ctx.currentTime+.05;
  if(muted)return;
  while(nextNote<ctx.currentTime+.3){
    const chord=(night?NIGHT:DAY)[Math.floor(step/8)%4], i=[0,1,2,3,2,1,2,1][step%8];
    if(night){tone(hz(chord[i]),nextNote,1.6,'sine',.06); if(step%8===0)tone(hz(chord[0]-24),nextNote,3,'sine',.07); nextNote+=.5}
    else{tone(hz(chord[i]),nextNote,.8,'triangle',.08); nextNote+=.3}
    step++;
  }
}
function crackle(){
  if(!ctx||muted||Math.random()>.5)return;
  const n=Math.floor(ctx.sampleRate*.02), buf=ctx.createBuffer(1,n,ctx.sampleRate), d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
  const src=ctx.createBufferSource(), g=ctx.createGain(); src.buffer=buf; g.gain.value=.05;
  src.connect(g).connect(ctx.destination); src.start();
}
function notes(list,gap,len,type,vol){if(!ctx)return;list.forEach((n,i)=>tone(hz(n),ctx.currentTime+i*gap,len,type,vol))}
