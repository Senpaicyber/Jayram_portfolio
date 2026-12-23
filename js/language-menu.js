const menu=document.querySelector('#demo-menu'),lang=document.querySelector('#demo-lang'),links=document.querySelector('#demo-links'),langs=document.querySelector('#demo-langs');
function close(){links.hidden=true;langs.hidden=true;menu.setAttribute('aria-expanded','false');lang.setAttribute('aria-expanded','false')}
function toggle(panel,button){const open=panel.hidden;close();panel.hidden=!open;button.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(links,menu);lang.onclick=()=>toggle(langs,lang);
links.querySelectorAll('a').forEach(a=>a.onclick=close);
const headings=[['#about-section h2','About Me','À propos'],['#skills-section h2','My Skills','Mes compétences'],['#journal-section h2','Professional Experience','Expérience professionnelle']];
headings.forEach(([selector,en,fr])=>{const el=document.querySelector(selector);if(el){el.dataset.en=en;el.dataset.fr=fr}});
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{const l=b.dataset.lang;document.documentElement.lang=l;lang.textContent=(l==='fr'?'FR':'EN')+' ▾';applyLanguage(l);close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});document.addEventListener('click',e=>{if(!e.target.closest('.demo-header'))close()});

