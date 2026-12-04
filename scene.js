// Поляна и предметы
const world=document.getElementById('world');
function el(tag,attrs={},parent){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function group(html,parent){const g=el('g',{},parent);g.innerHTML=html;return g}

// граница, по которой можно ходить (подогнана под картинку фона)
const EDGE=[[170,492],[381,299],[697,217],[990,228],[1260,311],[1471,392],[1553,580],[1236,745],[990,826],[650,826],[369,721],[123,580]];
const ground=el('g',{},world);
const back=el('image',{href:'day.jpg',x:-6.25,y:0,width:1612.5,height:900},ground);
el('image',{href:'night.jpg',width:1,height:1,opacity:0},ground); // загружаем заранее
function sky(isNight){back.setAttribute('href',isNight?'night.jpg':'day.jpg')}
// мостик у пруда
group('<path d="M960 478h120v48H960z" fill="#9c7048" stroke="#5a3a22" stroke-width="5"/><path d="M990 478v48M1020 478v48M1050 478v48" stroke="#5a3a22" stroke-width="3"/>',world);

const actors=el('g',{},world); // всё, что стоит на земле (сортируется по глубине)
const things=[];
// x,y: основание предмета; stand: куда подходит Пыжик
function thing(id,x,y,stand,html,label){
  const g=group(`<g transform="translate(${x} ${y})">${html}</g>`,actors);
  g.id=id; g.classList.add('thing'); g.dataset.y=y; g.setAttribute('role','button'); g.setAttribute('aria-label',label);
  things.push({id,g,x,y,stand}); return g;
}
const stump='<ellipse cy="-4" rx="62" ry="18" fill="#00000038"/><image href="stump.png" x="-60" y="-80" width="120" height="92"/>';
[[470,520],[610,440],[860,445],[560,690]].forEach(([x,y],i)=>thing('stump'+i,x,y,[x,y+2],stump,'Пенёк'));
thing('tea',900,665,[900,667],stump+'<g transform="translate(46 -8)"><path d="M-12 -22h24v16q-12 12-24 0z" fill="#fff"/><path d="M12 -18q12 4 0 10" stroke="#fff" stroke-width="4" fill="none"/></g>','Пенёк с чаем');
thing('fire',710,570,[710,640],`<ellipse rx="85" ry="36" fill="#777c80"/><ellipse rx="62" ry="24" fill="#3b2b22"/>
<path d="M-50 8L35 -35M50 8L-35 -35" stroke="#7a4f2f" stroke-width="16" stroke-linecap="round"/>
<g class="flame"><path d="M-30 -5Q-45 -50 -8 -70Q-8 -45 8 -100Q50 -50 28 -5Z" fill="#ff7a29"/><path d="M-14 -6Q-18 -35 3 -55Q24 -28 14 -6Z" fill="#ffd23f"/></g>`,'Костёр');
const bushShape='<g fill="#2f7d3c"><circle cx="-38" cy="-35" r="42"/><circle cx="35" cy="-38" r="45"/><circle cy="-70" r="48"/></g>';
thing('berries',200,540,[290,560],bushShape+'<g id="fruit" fill="#e0344f"><circle cx="-45" cy="-40" r="9"/><circle cx="-5" cy="-80" r="9"/><circle cx="40" cy="-45" r="9"/><circle cx="10" cy="-30" r="9"/><circle cx="25" cy="-90" r="9"/></g>','Ягодный куст');
thing('bush',420,380,[420,386],bushShape,'Куст, где можно спрятаться');
thing('mushrooms',1330,665,[1250,675],'<g id="shrooms"><path d="M-10 0v-30h20v30zM30 8v-18h14v18z" fill="#f3e6cf"/><path d="M-38 -27Q0 -85 38 -27ZM18 -8Q37 -40 58 -8Z" fill="#c8553d"/></g>','Грибы');
thing('fishing',1030,500,[975,505],'<g transform="scale(-1 1)"><path d="M15 0L-75 -105" stroke="#5a3a22" stroke-width="6"/><path d="M-75 -105V-15" stroke="#fff" stroke-width="2"/><circle cx="-75" cy="-14" r="8" fill="#e5484d"/></g>','Удочка');
thing('guitar',520,750,[595,760],'<g transform="rotate(18)"><path d="M-5 -70h10v-55h-10z" fill="#5a3a22"/><circle cy="-25" r="32" fill="#d98c3a"/><circle cy="-62" r="23" fill="#d98c3a"/><circle cy="-38" r="10" fill="#3b2b22"/></g>','Гитара');
thing('drum',1010,765,[935,775],'<path d="M-38 -55v50q38 24 76 0v-50z" fill="#b8434e"/><ellipse cy="-55" rx="38" ry="15" fill="#f3e6cf"/><path d="M-38 -45L-12 6L12 -38L38 -8" stroke="#ffd23f" stroke-width="4" fill="none"/>','Барабан');
thing('bells',1050,390,[1000,410],'<path d="M-50 0V-95H50V0" stroke="#8a5d3b" stroke-width="10" fill="none"/><g fill="#ffd23f"><path d="M-37 -55q12-50 24 0z"/><path d="M-9 -45q12-60 24 0z"/><path d="M19 -55q12-50 24 0z"/></g>','Колокольчики');
const style=el('style',{},world);
style.textContent='.flame{animation:f .5s infinite alternate;transform-origin:0 0}@keyframes f{to{transform:scale(.92,1.12)}}.fly{animation:w 4s ease-in-out infinite alternate}@keyframes w{to{transform:translate(30px,-40px);opacity:.2}}';
const flies=el('g',{'pointer-events':'none'},world);
for(let i=0;i<18;i++)el('circle',{class:'fly',cx:180+Math.random()*1240,cy:400+Math.random()*380,r:4,fill:'#fff27a',style:`animation-delay:-${Math.random()*4}s`},flies);
