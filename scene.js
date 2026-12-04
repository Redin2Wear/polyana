// Поляна и предметы
const world=document.getElementById('world');
function el(tag,attrs={},parent){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function group(html,parent){const g=el('g',{},parent);g.innerHTML=html;return g}

// граница, по которой можно ходить
const EDGE=[[800,265],[1560,540],[1330,850],[270,850],[40,540]];
const ground=group(`<rect x="-800" y="-500" width="3200" height="1900" fill="#4d7650"/>
<rect id="sky" x="-800" y="-500" width="3200" height="920" fill="#78b4e0"/>
<polygon points="${EDGE.join(' ')}" fill="#5fae55" stroke="#8b6b4a" stroke-width="12" stroke-linejoin="round"/>`,world);
const lights=group('',world);
function sky(isNight){
  document.getElementById('sky').setAttribute('fill',isNight?'#1b2150':'#78b4e0');
  lights.innerHTML=isNight
    ?'<circle cx="800" cy="110" r="48" fill="#fff6d5"/>'+[[150,90],[330,180],[520,70],[1080,120],[1300,60],[1470,200]].map(([x,y])=>`<path d="M${x} ${y-16}l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#fff6d5"/>`).join('')
    :'<circle cx="800" cy="110" r="55" fill="#ffe36e"/><g fill="#fff" opacity=".9"><ellipse cx="330" cy="130" rx="90" ry="30"/><ellipse cx="1250" cy="100" rx="110" ry="34"/></g>';
}
// забор
const posts=group('',world);
EDGE.forEach(([x,y],i)=>{const [a,b]=EDGE[(i+1)%EDGE.length];
  for(let t=0;t<1;t+=.125)el('rect',{x:x+(a-x)*t-6,y:y+(b-y)*t-38,width:12,height:44,rx:4,fill:'#a9825a'},posts);
  el('line',{x1:x,y1:y-24,x2:a,y2:b-24,stroke:'#a9825a','stroke-width':7},posts);
});
// пруд и мостик
const pond=group(`<ellipse cx="1190" cy="540" rx="180" ry="90" fill="#3f78a8" stroke="#8d9094" stroke-width="14"/>
<ellipse cx="1120" cy="570" rx="26" ry="11" fill="#4f9a4a"/><ellipse cx="1180" cy="500" rx="20" ry="9" fill="#4f9a4a"/>
<path d="M1280 515h130v50h-130z" fill="#9c7048" stroke="#6b4a2c" stroke-width="5"/>`,world);

const actors=el('g',{},world); // всё, что стоит на земле (сортируется по глубине)
const things=[];
// x,y: основание предмета; stand: куда подходит Пыжик
function thing(id,x,y,stand,html,label){
  const g=group(`<g transform="translate(${x} ${y})">${html}</g>`,actors);
  g.id=id; g.classList.add('thing'); g.dataset.y=y; g.setAttribute('role','button'); g.setAttribute('aria-label',label);
  things.push({id,g,x,y,stand}); return g;
}
const stump='<ellipse rx="42" ry="16" fill="#00000030"/><path d="M-36 -48V0Q0 18 36 0V-48Z" fill="#8a5d3b"/><ellipse cy="-48" rx="36" ry="14" fill="#c99b6d" stroke="#8a5d3b" stroke-width="4"/>';
[[470,520],[610,440],[860,445],[560,690]].forEach(([x,y],i)=>thing('stump'+i,x,y,[x,y+2],stump,'Пенёк'));
thing('tea',900,665,[900,667],stump+'<g transform="translate(46 -8)"><path d="M-12 -22h24v16q-12 12-24 0z" fill="#fff"/><path d="M12 -18q12 4 0 10" stroke="#fff" stroke-width="4" fill="none"/></g>','Пенёк с чаем');
thing('fire',710,570,[710,640],`<ellipse rx="85" ry="36" fill="#777c80"/><ellipse rx="62" ry="24" fill="#3b2b22"/>
<path d="M-50 8L35 -35M50 8L-35 -35" stroke="#7a4f2f" stroke-width="16" stroke-linecap="round"/>
<g class="flame"><path d="M-30 -5Q-45 -50 -8 -70Q-8 -45 8 -100Q50 -50 28 -5Z" fill="#ff7a29"/><path d="M-14 -6Q-18 -35 3 -55Q24 -28 14 -6Z" fill="#ffd23f"/></g>`,'Костёр');
const bushShape='<g fill="#2f7d3c"><circle cx="-38" cy="-35" r="42"/><circle cx="35" cy="-38" r="45"/><circle cy="-70" r="48"/></g>';
thing('berries',200,540,[290,560],bushShape+'<g id="fruit" fill="#e0344f"><circle cx="-45" cy="-40" r="9"/><circle cx="-5" cy="-80" r="9"/><circle cx="40" cy="-45" r="9"/><circle cx="10" cy="-30" r="9"/><circle cx="25" cy="-90" r="9"/></g>','Ягодный куст');
thing('bush',420,380,[420,386],bushShape,'Куст, где можно спрятаться');
thing('mushrooms',1385,670,[1300,690],'<g id="shrooms"><path d="M-10 0v-30h20v30zM30 8v-18h14v18z" fill="#f3e6cf"/><path d="M-38 -27Q0 -85 38 -27ZM18 -8Q37 -40 58 -8Z" fill="#c8553d"/></g>','Грибы');
thing('fishing',1350,552,[1396,548],'<path d="M15 0L-75 -105" stroke="#5a3a22" stroke-width="6"/><path d="M-75 -105V-15" stroke="#fff" stroke-width="2"/><circle cx="-75" cy="-14" r="8" fill="#e5484d"/>','Удочка');
thing('guitar',500,790,[570,800],'<g transform="rotate(18)"><path d="M-5 -70h10v-55h-10z" fill="#5a3a22"/><circle cy="-25" r="32" fill="#d98c3a"/><circle cy="-62" r="23" fill="#d98c3a"/><circle cy="-38" r="10" fill="#3b2b22"/></g>','Гитара');
thing('drum',1010,790,[935,800],'<path d="M-38 -55v50q38 24 76 0v-50z" fill="#b8434e"/><ellipse cy="-55" rx="38" ry="15" fill="#f3e6cf"/><path d="M-38 -45L-12 6L12 -38L38 -8" stroke="#ffd23f" stroke-width="4" fill="none"/>','Барабан');
thing('bells',1050,390,[1000,410],'<path d="M-50 0V-95H50V0" stroke="#8a5d3b" stroke-width="10" fill="none"/><g fill="#ffd23f"><path d="M-37 -55q12-50 24 0z"/><path d="M-9 -45q12-60 24 0z"/><path d="M19 -55q12-50 24 0z"/></g>','Колокольчики');
const style=el('style',{},world);
style.textContent='.flame{animation:f .5s infinite alternate;transform-origin:0 0}@keyframes f{to{transform:scale(.92,1.12)}}.fly{animation:w 4s ease-in-out infinite alternate}@keyframes w{to{transform:translate(30px,-40px);opacity:.2}}';
const flies=el('g',{'pointer-events':'none'},world);
for(let i=0;i<18;i++)el('circle',{class:'fly',cx:180+Math.random()*1240,cy:400+Math.random()*380,r:4,fill:'#fff27a',style:`animation-delay:-${Math.random()*4}s`},flies);
