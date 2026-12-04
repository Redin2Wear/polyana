// Пыжик: рисунок, ходьба, взаимодействия
const KEY='polyana-v1';
const data={name:'Пыжик',color:'#ffc94a',berries:0,fish:0,mushrooms:0,cooked:0};
try{Object.assign(data,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};
const PET=`<g class="body" fill="var(--pet)"><path d="M105 115Q85 50 130 95ZM195 115Q215 50 170 95Z"/><ellipse cx="150" cy="165" rx="78" ry="73"/><ellipse cx="150" cy="190" rx="48" ry="38" fill="#fff" opacity=".55"/><ellipse cx="118" cy="235" rx="22" ry="11"/><ellipse cx="182" cy="235" rx="22" ry="11"/>
<g fill="#2b2340"><circle cx="122" cy="145" r="11"/><circle cx="178" cy="145" r="11"/></g><g fill="#fff"><circle cx="126" cy="141" r="4"/><circle cx="182" cy="141" r="4"/></g><path d="M132 172Q150 192 168 172" fill="none" stroke="#2b2340" stroke-width="5" stroke-linecap="round"/></g>`;
const pet=el('g',{'pointer-events':'none'},actors);
const inner=group(PET,pet);
const tag=el('text',{x:0,y:-128,'text-anchor':'middle','font-size':24,'font-weight':700,fill:'#fff',stroke:'#0008','stroke-width':4,'paint-order':'stroke'},pet);
const pos={x:800,y:760}; let target=null, onArrive=null, sitting=false, jobs=[];
function place(hop=0){
  const lift=sitting?50:hop;
  pet.setAttribute('transform',`translate(${pos.x} ${pos.y-lift})`);
  inner.setAttribute('transform','scale(.55) translate(-150 -240)');
  pet.dataset.y=pos.y+1;
  camera();
  [...actors.children].sort((a,b)=>a.dataset.y-b.dataset.y).forEach((n,i)=>{if(actors.children[i]!==n)actors.insertBefore(n,actors.children[i])});
}
const touch=matchMedia('(pointer:coarse)');
function camera(){
  if(!touch.matches){world.setAttribute('viewBox','0 0 1600 900');return}
  const w=1000, h=w*innerHeight/innerWidth;
  const x=Math.max(0,Math.min(1600-w,pos.x-w/2)), y=Math.max(0,Math.min(900-h,pos.y-60-h/2));
  world.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);
}
addEventListener('resize',camera);
function say(text){document.getElementById('say').textContent=text}
function bag(){document.getElementById('bag').textContent=`🍓 ${data.berries}  🍄 ${data.mushrooms}  🐟 ${data.fish}  🍢 ${data.cooked}`}
function later(fn,ms){jobs.push(setTimeout(fn,ms))}
let bite=false, fishing=false;
function stopActions(){jobs.forEach(clearTimeout);jobs=[];sitting=false;bite=false;fishing=false;pet.setAttribute('opacity',1)}

function inside(x,y){let hit=false;for(let i=0,j=EDGE.length-1;i<EDGE.length;j=i++){const [a,b]=EDGE[i],[c,d]=EDGE[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit}return hit}
// костёр и пруд обходим стороной
const BLOCKS=[[710,565,100,48],[1243,481,240,122]];
function walk(x,y,then){stopActions();say('');target={x,y};onArrive=then||null}
let prev=0;
function frame(t){
  const dt=Math.min(.05,(t-prev)/1000||0); prev=t;
  if(target){
    const dx=target.x-pos.x, dy=target.y-pos.y, dist=Math.hypot(dx,dy), v=300*dt;
    if(dist<=Math.max(v,3)){pos.x=target.x;pos.y=target.y;target=null;place();const f=onArrive;onArrive=null;if(f)f()}
    else{
      let nx=pos.x+dx/dist*v, ny=pos.y+dy/dist*v;
      for(const [cx,cy,rx,ry] of BLOCKS){
        const ex=(nx-cx)/rx, ey=(ny-cy)/ry, d=Math.hypot(ex,ey);
        if(d<1){const side=(dx*(cy-pos.y)-dy*(cx-pos.x))>0?1:-1, a=Math.atan2(ey,ex)+side*v/rx;nx=cx+Math.cos(a)*rx*1.01;ny=cy+Math.sin(a)*ry*1.01}
      }
      pos.x=nx;pos.y=ny;place(Math.abs(Math.sin(t/90))*12);
    }
  }
  requestAnimationFrame(frame);
}
function pick(id,key,text){
  const items=document.getElementById(id);
  if(items.style.display==='none'){say('Пока пусто, подрастут позже');return}
  data[key]+=3;items.style.display='none';setTimeout(()=>items.style.display='',20000);
  notes([72,76,79],.1,.2);say(text);bag();save();
}
function use(id){
  if(id.startsWith('stump')){sitting=true;place();say('Уютно сидеть у костра')}
  if(id==='tea'){sitting=true;place();say('Пьём тёплый чай…');later(()=>{notes([67,72],.2,.3,'sine');say('Согрелись!')},2000)}
  if(id==='fire'){
    const key=data.fish?'fish':data.mushrooms?'mushrooms':null;
    say(key==='fish'?'Жарим рыбу…':key?'Жарим грибы…':'Жарим зефир…');
    later(()=>{if(key)data[key]--;data.cooked++;notes([60,64,67,72],.1,.25);say('Готово! Вкусно пахнет');bag();save()},3000);
  }
  if(id==='berries')pick('fruit','berries','Собрали 3 ягоды');
  if(id==='mushrooms')pick('shrooms','mushrooms','Нашли 3 гриба');
  if(id==='bush'){pet.setAttribute('opacity',.15);say('Тсс! Пыжик спрятался')}
  if(id==='fishing')fish();
  if(id==='guitar'){notes([48,55,60,64,67,72,67,64],.18,.9,'triangle',.18);say('Играем на гитаре')}
  if(id==='drum'){notes([36,36,43,36,36,43,43,36],.2,.18,'sine',.35);say('Бум-бум!')}
  if(id==='bells'){notes([84,88,91,96,91,88],.2,1,'sine',.12);say('Дзинь-дзинь')}
}
function fish(){
  sitting=false;fishing=true;say('Ловим… ждите поклёвку');
  later(()=>{bite=true;notes([88,88],.12,.1,'square',.08);say('Клюёт! Жмите на удочку!');
    later(()=>{bite=false;fishing=false;say('Ушла… Нажмите на удочку ещё раз')},1500)},2000+Math.random()*4000);
}
world.addEventListener('pointerdown',e=>{
  const node=e.target.closest('.thing');
  if(node){
    if(node.id==='fishing'&&fishing){
      const caught=bite;stopActions();
      if(caught){data.fish++;notes([72,79,84],.1,.2);say('Поймали рыбку!');bag();save()}else say('Рано! Закиньте ещё раз');
      return;
    }
    const t=things.find(o=>o.id===node.id);walk(t.stand[0],t.stand[1],()=>use(t.id));return;
  }
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(world.getScreenCTM().inverse());
  if(inside(p.x,p.y)&&!BLOCKS.some(([cx,cy,rx,ry])=>Math.hypot((p.x-cx)/rx,(p.y-cy)/ry)<1))walk(p.x,p.y);
});
bag();place();requestAnimationFrame(frame);
