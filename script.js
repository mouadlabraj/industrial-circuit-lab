// Add each public Tinkercad share URL to the matching shareUrl field below.
const projects = [
  { title: { fr: 'Éclairage automatique selon la luminosité', en: 'Automatic light control by brightness', ar: 'إضاءة تلقائية حسب شدة الضوء' }, shareUrl: 'https://www.tinkercad.com/things/gCfc5qCOkjp-super-kieran-vihelmo?sharecode=hcksAlTXi9F3Xs9J3IAPOlS8co7QK-MkdhEIhBuFfgk', image: 'assets/super-kieran-vihelmo.png' },
  { title: { fr: 'LED commandée par une résistance variable', en: 'LED controlled by a variable resistor', ar: 'التحكم في LED بمقاومة متغيرة' }, shareUrl: 'https://www.tinkercad.com/things/lQPprhOgSvf-daring-amberis-wluff?sharecode=aB5yIV6MKs2HMTwAZYMEpmzwjSj2JqCnuJfGtod4zyQ', image: 'assets/daring-amberis-wluff.png' },
  { title: { fr: 'Alarme sonore avec buzzer et LED', en: 'Buzzer and LED alert', ar: 'إنذار صوتي باستعمال الجرس وLED' }, shareUrl: 'https://www.tinkercad.com/things/1XdNoR8ZlhJ-brave-kieran-waasa?sharecode=qo73sxbNEiRR6MJHhpFKVKxyRKwykydm29FqvXzZ_uw', image: 'assets/brave-kieran-waasa.png' },
  { title: { fr: 'Afficheur numérique à 7 segments', en: 'Arduino 7-segment display', ar: 'شاشة أردوينو بسبعة أجزاء' }, shareUrl: 'https://www.tinkercad.com/things/eA8XekMbrF8-fantastic-esboo?sharecode=dKS7oyrMHxMFYnwth3PgpUej_YR-QiQT8SZf0Z7bnis', image: 'assets/fantastic-esboo.png' },
  { title: { fr: 'Signalisation par LED avec bouton poussoir', en: 'Push-button LED signal', ar: 'إشارة LED بزر ضغط' }, shareUrl: 'https://www.tinkercad.com/things/1tl3WimtkGm-glorious-maimu-elzing?sharecode=9w41nF_QW-NBbm3cLSjQho49yu0TACdc9iFGFtWDK_c', image: 'assets/glorious-maimu-elzing.png' },
  { title: { fr: 'Affichage sur écran LCD', en: 'Arduino LCD display', ar: 'عرض على شاشة LCD' }, shareUrl: 'https://www.tinkercad.com/things/40WxdW48wjD-surprising-luulia-tumelo?sharecode=WL7i5z58EB_KjWI0debOhFLExJaJknLppZ9C2jubTBs', image: 'assets/surprising-lutlia-tumelo.png' }
];

const copy = {
  fr: {language:'Langue',eyebrow:'PORTFOLIO • ÉLECTRONIQUE',headline:'Des idées qui prennent vie.',intro:'Une collection de circuits Arduino imaginés et simulés sur Tinkercad.',explore:'Explorer les projets',collection:'LA COLLECTION',projectsTitle:'Projets Arduino',searchPlaceholder:'Rechercher un projet…',filterAll:'Tous',filterShared:'Avec lien',empty:'Aucun projet ne correspond à cette recherche.',noteTitle:'À propos des liens',noteBody:'Les boutons s’activent quand un lien de partage Tinkercad public est ajouté dans les réglages du projet.',footer:'Circuits simulés sur Tinkercad · Portfolio étudiant',circuit:'CIRCUIT ARDUINO',ready:'Lien disponible',pending:'Lien à ajouter',view:'Ouvrir le circuit',missing:'Lien à ajouter',count:n=>`${n} projets`},
  en: {language:'Language',eyebrow:'PORTFOLIO • ELECTRONICS',headline:'Ideas brought to life.',intro:'A collection of Arduino circuits designed and simulated on Tinkercad.',explore:'Explore projects',collection:'THE COLLECTION',projectsTitle:'Arduino projects',searchPlaceholder:'Search projects…',filterAll:'All',filterShared:'With link',empty:'No projects match your search.',noteTitle:'About the links',noteBody:'Buttons become active when a public Tinkercad share link is added to the project settings.',footer:'Simulated on Tinkercad · Student portfolio',circuit:'ARDUINO CIRCUIT',ready:'Link available',pending:'Link to add',view:'Open circuit',missing:'Add link',count:n=>`${n} projects`},
  ar: {language:'اللغة',eyebrow:'معرض الأعمال • إلكترونيات',headline:'أفكار تتحول إلى مشاريع.',intro:'مجموعة من دوائر أردوينو المصممة والمحاكاة على Tinkercad.',explore:'تصفح المشاريع',collection:'المجموعة',projectsTitle:'مشاريع أردوينو',searchPlaceholder:'ابحث عن مشروع…',filterAll:'الكل',filterShared:'برابط',empty:'لا توجد مشاريع تطابق البحث.',noteTitle:'حول الروابط',noteBody:'تعمل الأزرار بعد إضافة رابط مشاركة عام من Tinkercad في إعدادات المشروع.',footer:'محاكاة على Tinkercad · معرض طلابي',circuit:'دائرة أردوينو',ready:'الرابط متاح',pending:'أضف الرابط',view:'افتح الدائرة',missing:'أضف رابطاً',count:n=>`${n} مشاريع`}
};

let language = 'fr';
let activeFilter = 'all';
const grid = document.querySelector('#project-grid');
const search = document.querySelector('#search-input');
const emptyState = document.querySelector('#empty-state');

function render() {
  const t = copy[language];
  const query = search.value.trim().toLowerCase();
  const visible = projects.filter(project => {
    const searchableTitle = Object.values(project.title).join(' ').toLowerCase();
    const matchesText = searchableTitle.includes(query);
    const matchesFilter = activeFilter === 'all' || Boolean(project.shareUrl);
    return matchesText && matchesFilter;
  });
  grid.innerHTML = visible.map((project, index) => {
    const hasLink = /^https:\/\//i.test(project.shareUrl);
    const href = hasLink ? `href="${escapeAttribute(project.shareUrl)}" target="_blank" rel="noopener noreferrer"` : '';
    return `<article class="project-card">
      <div class="preview"><span class="preview-tag">${t.circuit}</span><img class="circuit-photo" src="${escapeAttribute(project.image)}" alt="${escapeHTML(project.title[language])}" onerror="this.remove()"><div class="mini-board">ARDUINO&nbsp; UNO</div><i class="pin pin-one"></i><i class="pin pin-two"></i></div>
      <div class="card-content"><div class="card-topline"><span class="card-index">PROJECT ${String(projects.indexOf(project)+1).padStart(2,'0')}</span><span class="card-badge ${hasLink?'ready':''}">${hasLink?t.ready:t.pending}</span></div>
      <h3>${escapeHTML(project.title[language])}</h3><p>${language==='ar'?'محاكاة دائرة إلكترونية على أردوينو.':'Simulation de circuit électronique avec Arduino.'}</p>
      <div class="card-actions"><a class="text-link ${hasLink?'':'disabled'}" ${href} ${hasLink?'':'aria-disabled="true"'}>${hasLink?t.view:t.missing} <span aria-hidden="true">${hasLink?'↗':'＋'}</span></a><span>Tinkercad</span></div></div></article>`;
  }).join('');
  emptyState.hidden = visible.length > 0;
  document.querySelector('#project-count').textContent = t.count(visible.length);
}

function escapeHTML(value){return value.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function escapeAttribute(value){return escapeHTML(value);}

document.querySelector('#language-select').addEventListener('change', event => {
  language = event.target.value;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => { const value = copy[language][el.dataset.i18n]; if(value) el.textContent = value; });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = copy[language][el.dataset.i18nPlaceholder]; });
  render();
});
document.querySelector('#theme-toggle').addEventListener('click', event => {
  const dark = document.body.classList.toggle('dark');
  event.currentTarget.textContent = dark ? '☀' : '☾';
  event.currentTarget.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre');
});
search.addEventListener('input', render);
document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter-button').forEach(item => item.classList.toggle('active', item === button));
  render();
}));
render();
