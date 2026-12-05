const phone='212691603131';
const defaultMessage="Bonjour FMI Service, je souhaite avoir plus d'informations concernant vos services de personnel de maison. Merci.";
const whatsapp=message=>`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
document.querySelectorAll('[data-whatsapp]').forEach(link=>{const service=link.dataset.whatsapp;link.href=whatsapp(service?`Bonjour FMI Service, je suis intéressé(e) par votre service de ${service}. Pourriez-vous me communiquer les disponibilités et les tarifs ? Merci.`:defaultMessage);});
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
document.querySelector('#request-form').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const data=new FormData(form);const message=`Bonjour FMI Service, je souhaite faire une demande de personnel.\n\nNom : ${data.get('name').trim()}\nTéléphone : ${data.get('phone').trim()}\nVille : ${data.get('city').trim()}\nService : ${data.get('service')}\nMessage : ${data.get('message').trim()||'Non précisé'}\n\nMerci de me contacter pour les disponibilités et les tarifs.`;const link=document.querySelector('#request-link');link.href=whatsapp(message);link.hidden=false;document.querySelector('#form-status').textContent='Votre demande est prête. Ouvrez WhatsApp pour la vérifier et l’envoyer.';link.focus();window.open(link.href,'_blank','noopener,noreferrer');});
document.querySelector('#year').textContent=new Date().getFullYear();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>{observer.observe(el);el.classList.add('animate');});}
