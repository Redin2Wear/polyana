// Конструктор и кнопки
const $=id=>document.getElementById(id);
const COLORS={'Жёлтый':'#ffc94a','Зелёный':'#8ee08a','Голубой':'#7fd0f5','Розовый':'#ff9ec4','Фиолетовый':'#b69cff','Оранжевый':'#ff9a52'};
const preview=el('svg',{viewBox:'70 60 160 195',width:100,height:122,id:'preview'});
preview.innerHTML=PET; $('name').before(preview);
function apply(){
  document.documentElement.style.setProperty('--pet',data.color);
  tag.textContent=data.name||'Пыжик';
  [...$('colors').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===data.color));
}
for(const [name,c] of Object.entries(COLORS)){
  const b=document.createElement('button');b.style.background=c;b.dataset.c=c;b.setAttribute('aria-label',name);
  b.onclick=()=>{data.color=c;apply();save()};$('colors').appendChild(b);
}
$('name').value=data.name;
$('name').oninput=e=>{data.name=e.target.value;apply();save()};
$('enter').onclick=()=>{startAudio();$('creator').hidden=true;say('Нажмите на землю или на любой предмет')};
$('edit').onclick=()=>{$('creator').hidden=false};
function setTime(isNight){
  night=isNight;step=0;sky(night);
  flies.style.display=night?'':'none';
  ground.style.filter=actors.style.filter=night?'brightness(.65)':'';
  $('time').textContent=night?'День':'Ночь';
}
$('time').onclick=()=>setTime(!night);
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'Звук: выкл':'Звук: вкл'};
const root=document.documentElement;
if(!root.requestFullscreen)$('full').hidden=true;
$('full').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():root.requestFullscreen();if(p)p.catch(()=>say('Полный экран здесь недоступен'))};
document.addEventListener('fullscreenchange',()=>$('full').textContent=document.fullscreenElement?'Свернуть':'На весь экран');
setTime(false);apply();
