const find = selector => document.querySelector(selector);
const toggle = find('#toggle'), menu = find('#menu'), dropdown = find('nav details');
function showMenu(open) {
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.querySelector('path').setAttribute('d',open ? 'M4 4l16 16M4 20 20 4':'M2 7h20M2 16h20');
  if(!open) dropdown.open=false;
}
toggle.onclick=()=>showMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{
  if(!e.target.closest('header') || e.target.closest('a')) showMenu(false);
  else if(!dropdown.contains(e.target)) dropdown.open=false;
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && (dropdown.open || menu.classList.contains('open'))){
    showMenu(false);
    (toggle.offsetWidth?toggle:find('nav summary')).focus();
  }
});
const slides=Array.from(document.querySelectorAll('.slide'));
let index=0;
function move(delta){
  index=(index+delta+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.hidden=i!==index);
  find('#num').textContent='0'+(index+1);
  find('.rail').style.setProperty('--x',index*100+'%');
}
if(slides.length>1){
  find('#prev').onclick=()=>move(-1);
  find('#next').onclick=()=>move(1);
}
const form=find('#request'), service=form.elements.service;
const prompts=['Tell us about your workload and hours.','How many loads per week? Which routes and shifts?','Which tasks and how many orders per week?','How many users need support? Please leave out passwords.','Which services and hours do you have in mind?'];
function hint(){form.elements.message.placeholder=prompts[service.selectedIndex]||prompts[0]}
hint();
service.addEventListener('change',hint);
document.querySelectorAll('.hero .btn').forEach(button=>button.onclick=()=>{
  if(slides.length>1){service.selectedIndex=index+1;hint()}
});
form.addEventListener('submit',event=>{
  if(form.hasAttribute('data-preview')){
    event.preventDefault();
    find('#result').textContent='Preview only. Your request was not sent.';
  }
});
