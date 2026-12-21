const header=document.querySelector('.site-header');
const progressBar=document.getElementById('progressBar');
const sectionCurrent=document.getElementById('sectionCurrent');
const navLinks=[...document.querySelectorAll('#mainNav a')];
const sections=[...document.querySelectorAll('main section[id]')];
const reveals=[...document.querySelectorAll('.reveal')];
const menuButton=document.getElementById('menuButton');

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.12});
reveals.forEach(el=>revealObserver.observe(el));

const levelObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return;
 entry.target.querySelectorAll('.level-fill').forEach(fill=>fill.style.width=`${parseFloat(fill.dataset.w)*100}%`);
 levelObserver.unobserve(entry.target);
}),{threshold:.3});
document.querySelectorAll('.level-card').forEach(card=>levelObserver.observe(card));

const updateScroll=()=>{
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progressBar.style.width=`${max>0?(window.scrollY/max)*100:0}%`;
 let current=sections[0];
 sections.forEach(section=>{if(window.scrollY+window.innerHeight*.35>=section.offsetTop)current=section});
 const index=current?.dataset.index||'01';
 sectionCurrent.textContent=index;
 navLinks.forEach(link=>link.classList.toggle('active',link.dataset.section===current?.id));
};
window.addEventListener('scroll',updateScroll,{passive:true});
window.addEventListener('resize',updateScroll);updateScroll();

navLinks.forEach(link=>link.addEventListener('click',()=>header.classList.remove('mobile-open')));
menuButton?.addEventListener('click',()=>header.classList.toggle('mobile-open'));

document.querySelectorAll('.experience-tab').forEach(tab=>tab.addEventListener('click',()=>{
 document.querySelectorAll('.experience-tab').forEach(item=>item.classList.remove('active'));
 document.querySelectorAll('.experience-content').forEach(item=>item.classList.remove('active'));
 tab.classList.add('active');
 document.querySelector(`[data-panel="${tab.dataset.experience}"]`)?.classList.add('active');
}));

document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(item=>item.classList.remove('active'));button.classList.add('active');
 const filter=button.dataset.filter;
 document.querySelectorAll('.skills article').forEach(card=>card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter));
}));

const projectFilters=document.querySelectorAll('[data-project-filter]');
const projectCards=document.querySelectorAll('.project');
const projectCount=document.getElementById('projectCount');
projectFilters.forEach(button=>button.addEventListener('click',()=>{
 projectFilters.forEach(item=>item.classList.remove('active'));button.classList.add('active');
 const filter=button.dataset.projectFilter;let count=0;
 projectCards.forEach(card=>{const visible=filter==='all'||card.dataset.projectCategory.split(' ').includes(filter);card.classList.toggle('hidden',!visible);if(visible)count++});
 projectCount.textContent=count;
}));

const drawer=document.getElementById('projectDrawer');
const backdrop=document.getElementById('drawerBackdrop');
const drawerClose=document.getElementById('drawerClose');
const drawerNumber=document.getElementById('drawerNumber');
const drawerType=document.getElementById('drawerType');
const drawerTitle=document.getElementById('drawerTitle');
const drawerText=document.getElementById('drawerText');
const drawerTags=document.getElementById('drawerTags');
const drawerLink=document.getElementById('drawerLink');
const projectData={
 siem:{number:'01',type:'BLUE TEAM · SIEM PERSO',title:'SIEM Home Lab',text:'Lab de détection perso. Elasticsearch, Kibana et Logstash sont déployés avec Docker Compose, avec des règles custom (ssh_bruteforce, suspicious_login), une ingestion de logs et des alertes webhook en Python.',tags:['ELK Stack','Docker Compose','Détection','Webhook Python'],link:'projects/siem-home-lab.html'},
 toolkit:{number:'02',type:'PYTHON · AUTOMATISATION',title:'Cyber Automation Toolkit',text:'Toolbox Python modulaire : port_scanner, dns_enum, ssh_audit et log_monitor. Les rapports horodatés sont générés automatiquement par cible. Utilisée uniquement sur mes propres machines ou en environnement de test.',tags:['Python','Port scan','DNS enum','SSH audit','Reporting'],link:'projects/cyber-automation-toolkit.html'},
 toolbox:{number:'03',type:'PROJET DE GROUPE M1 · CHEF DE PROJET',title:'Pentest Toolbox',text:'Projet de groupe du M1. J’étais chef de projet et je m’occupais de la partie cyber et réseau. La plateforme lance des scans (Nmap, OWASP ZAP, sqlmap, Hydra, Metasploit, OpenVAS) et génère un rapport avec les vulnérabilités trouvées.',tags:['FastAPI','Celery','React','PostgreSQL','Docker']},
 intranet:{number:'04',type:'MICROSOFT 365',title:'Migration Intranet Joomla → SharePoint Online',text:'Remplacement d’un intranet Joomla par SharePoint Online, avec intégration de Teams et automatisation de certains flux via Power Automate.',tags:['SharePoint','Teams','Power Automate','M365']},
 mail:{number:'05',type:'MESSAGERIE & SÉCURITÉ MAIL',title:'BlueMind → Exchange Online',text:'Migration de la messagerie interne vers Exchange Online, avec reconfiguration DNS et transfert des données.',tags:['Exchange Online','DNS','M365','Sécurité mail']},
 docker:{number:'06',type:'CONTENEURISATION',title:'Déploiement Docker via GPO',text:'Conteneurisation d’applications métiers avec Docker, déployées automatiquement sur tous les postes du parc Active Directory via GPO.',tags:['Docker','GPO','Active Directory','Windows Server']},
 infra:{number:'07',type:'RÉSEAUX · VIRTUALISATION',title:'Infrastructure réseau virtualisée',text:'Déploiement d’une infra multi-VM complète pendant la formation : serveur DHCP, supervision réseau Zabbix et gestion des stratégies de groupe.',tags:['Zabbix','VirtualBox','DHCP / DNS','GPO']}
};
const closeDrawer=()=>{drawer.classList.remove('open');backdrop.classList.remove('open');drawer.setAttribute('aria-hidden','true');document.body.style.overflow=''};
document.querySelectorAll('.project-open').forEach(button=>button.addEventListener('click',()=>{
 const card=button.closest('.project');const data=projectData[card.dataset.project];if(!data)return;
 drawerNumber.textContent=data.number;drawerType.textContent=data.type;drawerTitle.textContent=data.title;drawerText.textContent=data.text;drawerTags.innerHTML=data.tags.map(tag=>`<span>${tag}</span>`).join('');
 drawerLink.hidden=!data.link;if(data.link)drawerLink.href=data.link;
 drawer.classList.add('open');backdrop.classList.add('open');drawer.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}));
drawerClose.addEventListener('click',closeDrawer);backdrop.addEventListener('click',closeDrawer);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});

const soundToggle=document.getElementById('soundToggle');
const ambientAudio=document.getElementById('ambientAudio');
if(soundToggle&&ambientAudio){
 ambientAudio.volume=.16;
 soundToggle.addEventListener('click',async()=>{
  if(ambientAudio.paused){
   try{await ambientAudio.play();soundToggle.setAttribute('aria-pressed','true');soundToggle.setAttribute('aria-label','Couper la bande son')}
   catch(e){}
  }else{
   ambientAudio.pause();soundToggle.setAttribute('aria-pressed','false');soundToggle.setAttribute('aria-label','Activer la bande son');
  }
 });
}
