// Menú responsive: abrir/cerrar en móvil
const nav = document.querySelector('.nav');
const toggleBtn = document.querySelector('.nav__toggle');
if (toggleBtn){
  toggleBtn.addEventListener('click', ()=> {
    nav.classList.toggle('open');
  });
}

// Dropdowns (desktop y touch)
document.querySelectorAll('.dropdown').forEach(d => {
  const btn = d.querySelector('.dropdown__toggle');
  btn.addEventListener('mouseenter', ()=> d.classList.add('open'));
  d.addEventListener('mouseleave', ()=> d.classList.remove('open'));
  // soporte touch/click
  btn.addEventListener('click', (e)=> {
    e.preventDefault();
    const opened = d.classList.contains('open');
    document.querySelectorAll('.dropdown.open').forEach(x => x.classList.remove('open'));
    if (!opened) d.classList.add('open');
  });
});

// IntersectionObserver para revelar tarjetas al hacer scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.animationDelay = (Math.random()*0.2 + 0.05)+'s';
      entry.target.classList.add('reveal');
      io.unobserve(entry.target);
    }
  });
},{threshold:0.15});

document.querySelectorAll('.card, .partner-card, .training__card, .blog__item').forEach(el=>io.observe(el));

// Tabs en “Nuestra experiencia”
const tabs = document.querySelectorAll('.tab');
const panels = {
  ai: document.querySelector('#panel-ai'),
  data: document.querySelector('#panel-data'),
  apps: document.querySelector('#panel-apps')
};
tabs.forEach(t=>{
  t.addEventListener('click', ()=>{
    const target = t.dataset.tab;
    tabs.forEach(x=>x.classList.remove('is-active'));
    t.classList.add('is-active');
    Object.values(panels).forEach(p=>p.classList.remove('is-active'));
    panels[target].classList.add('is-active');
  });
});
