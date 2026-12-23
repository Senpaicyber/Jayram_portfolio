const dictionary = {
"Get in Touch":"Me contacter",
"Scroll":"Défiler","About Me":"À propos de moi","Professional Profile":"Profil professionnel","I'm":"Je suis",
"Experienced Security Officer":"Agent de sécurité expérimenté",
"with over a decade of expertise in":"avec plus de dix ans d’expertise en",
"safety operations, risk management, and emergency response":"opérations de sécurité, gestion des risques et intervention d’urgence",
". Former member of the":". Ancien membre de la",
"French Foreign Legion":"Légion étrangère française",
", Actively engaged as a":", actuellement engagé comme",
"Volunteer Firefighter":"Pompier volontaire","in":"à","Fribourg, Switzerland":"Fribourg, Suisse",
", since January 2023. Demonstrates strong proficiency in":", depuis janvier 2023. Il maîtrise les",
"security protocols, threat mitigation, communication under high-pressure situations":"protocoles de sécurité, l’atténuation des menaces et la communication sous pression",
", and upholding exceptional professional ethics.":", et fait preuve d’une éthique professionnelle exemplaire.",
"My Skills":"Mes compétences","Emergency Intervention":"Intervention d’urgence","Multilingual Communication":"Communication multilingue","Team Leadership & Management":"Direction et gestion d’équipe","Conflict Resolution":"Résolution de conflits","Computer Skills (MS Office)":"Informatique (MS Office)","Discipline & Rigor":"Discipline et rigueur",
"Professional Experience":"Expérience professionnelle","Firefighter":"Pompier","Fribourg, Switzerland • 2023–Present":"Fribourg, Suisse • 2023–aujourd’hui","Volunteer":"Bénévole",
"Responding to fire emergencies, rescues, and road accidents.":"Intervenir lors d’incendies, de sauvetages et d’accidents de la route.",
"Conducting regular training and simulations.":"Participer à des formations et simulations régulières.",
"Applying first aid and teamwork in high-risk environments.":"Appliquer les premiers secours et travailler en équipe en milieu à risque.",
"Supporting civil security operations and community prevention.":"Soutenir les opérations de sécurité civile et la prévention communautaire.",
"Military • 2015–2022":"Militaire • 2015–2022","Corporal":"Caporal",
"Operational missions in France (Vigipirate) and abroad (OPEX).":"Missions opérationnelles en France (Vigipirate) et à l’étranger (OPEX).",
"Securing sensitive sites, reconnaissance, and maintaining order.":"Sécuriser les sites sensibles, effectuer des reconnaissances et maintenir l’ordre.",
"Training in combat and close protection tactics.":"Formation aux techniques de combat et de protection rapprochée.",
"Leading and supervising teams in demanding conditions.":"Diriger et encadrer des équipes dans des conditions exigeantes.",
"Maintaining physical fitness and operational readiness.":"Maintenir une bonne condition physique et la préparation opérationnelle.",
"Get In Touch":"Me contacter","Name":"Nom","Email":"E-mail","Phone":"Téléphone","Address":"Adresse","Switzerland":"Suisse",
"Write your message...":"Écrivez votre message…","Send Message":"Envoyer le message","Your message was sent, thank you!":"Votre message a été envoyé, merci !",
"All rights reserved.":"Tous droits réservés.","Design based on a":"Conception inspirée d’un modèle","template.":"de","Linkedin":"LinkedIn"
};
const norm=s=>s.trim().replace(/\s+/g,' ');
const records=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){
 if(!n.parentElement || n.parentElement.closest('script,style,noscript,.demo-header'))return NodeFilter.FILTER_REJECT;
 return n.textContent.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
}});
while(walker.nextNode()){
 const n=walker.currentNode, key=norm(n.data);
 if(Object.prototype.hasOwnProperty.call(dictionary,key))records.push({n,original:n.data,fr:dictionary[key]});
}
const attrs=[];
document.querySelectorAll('input[type="submit"], [alt], [aria-label]').forEach(el=>{
 for(const attr of ['value','alt','aria-label']){
  if(!el.hasAttribute(attr))continue;
  const value=el.getAttribute(attr);
  const extra={'Toggle experience details':'Afficher les détails de l’expérience','Images':'Images','Image':'Image','divider':'Séparateur'};
  const fr=dictionary[value]||extra[value];
  if(fr)attrs.push({el,attr,value,fr});
 }
});
function applyLanguage(l){
 records.forEach(({n,original,fr})=>{n.data=l==='fr'?(original.match(/^\s*/)[0]+fr+original.match(/\s*$/)[0]):original});
 attrs.forEach(({el,attr,value,fr})=>el.setAttribute(attr,l==='fr'?fr:value));
 document.querySelectorAll('.demo-header [data-en][data-fr]').forEach(el=>el.textContent=el.dataset[l]);
}

const bio=document.querySelector('#about-section p.gsap-reveal');
if(bio){
 const english=bio.innerHTML;
 const french='<span style="color:royalblue;font-weight:bold">Agent de sécurité expérimenté</span> avec plus de dix ans d’expertise en <span style="color:royalblue;font-weight:bold">opérations de sécurité, gestion des risques et intervention d’urgence</span>. Ancien membre de la <span style="color:royalblue;font-weight:bold">Légion étrangère française</span>, il exerce comme <span style="color:royalblue;font-weight:bold">pompier volontaire</span> à <span style="color:royalblue;font-weight:bold">Fribourg, Suisse</span>, depuis janvier 2023. Il maîtrise les protocoles de sécurité, l’atténuation des menaces et la communication sous pression, et fait preuve d’une éthique professionnelle exemplaire.';
 const originalApply=applyLanguage;
 applyLanguage=function(l){originalApply(l);bio.innerHTML=l==='fr'?french:english};
}

/* Translate the footer around its dynamically generated year and credit link. */
const footer=document.querySelector('.site-copyright');
if(footer){
 const footerNodes=[];
 const fw=document.createTreeWalker(footer,NodeFilter.SHOW_TEXT);
 while(fw.nextNode()){
  const n=fw.currentNode;
  if(n.parentElement.closest('script'))continue;
  if(n.data.includes('All rights reserved.'))footerNodes.push([n,n.data,n.data.replace('All rights reserved.','Tous droits réservés.')]);
  if(n.data.includes('Design based on a'))footerNodes.push([n,n.data,n.data.replace('Design based on a','Modèle inspiré de')]);
  if(n.data.includes('template.'))footerNodes.push([n,n.data,n.data.replace('template.','')]);
 }
 const previousApply=applyLanguage;
 applyLanguage=function(l){previousApply(l);footerNodes.forEach(([n,en,fr])=>n.data=l==='fr'?fr:en)};
}
