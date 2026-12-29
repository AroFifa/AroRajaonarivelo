/* CV : la langue (FR / EN), le bouton Imprimer, le bon fichier PDF. */
(() => {
  'use strict';

  const en = {
    'meta.title': 'CV · Aro Rajaonarivelo, full-stack developer',
    'meta.desc': 'Curriculum vitae of Aro Rajaonarivelo, full-stack developer in Antananarivo: experience, projects, education, skills.',
    'bar.back': 'Back to the house',
    'bar.lang': 'Language',
    'bar.pdf': 'Download the PDF',
    'bar.print': 'Print',
    'top.photo': 'Portrait of Aro Rajaonarivelo',
    'top.role': 'Full-stack developer',
    'top.profile': 'I design and build custom apps, shaped by what the client needs: web, mobile or desktop.',
    'c.mail': 'Email',
    'c.site': 'Portfolio',
    'c.city': 'City',
    's.exp': 'Experience',
    'x1.t': 'Developer',
    'x1.d': 'April 2024 – today',
    'x1.a': 'Development of payroll and human resources management software.',
    'x1.b': 'Medical service module, with a feature that predicts sick leave.',
    'x2.t': 'Application developer intern',
    'x2.d': 'Aug – Nov 2023',
    'x2.o': 'Direction Générale des Impôts (tax office) · Madagascar',
    'x2.a': 'Development of a mobile app for local taxation.',
    's.proj': 'Projects',
    'p1': 'Attendance for a Sunday school, on the phone, even with no network.',
    'p2': 'Tasks, habits and turn-taking, with encrypted sync.',
    'p3': 'Personal budget in ariary: bills, goals, forecast.',
    'p4': 'From an idea to a company, in nine stages.',
    's.edu': 'Degrees and education',
    'e1': 'ESTIA (France), CGE-accredited. BIHAR programme, followed at IT University through eBIHAR. Awarded in June 2026.',
    'e2.t': 'Master 1 in computer science',
    'e3.t': 'Bachelor’s degree in computer science',
    'e3': 'IT University, Antananarivo. Development track.',
    's.skills': 'Skills',
    'k1': 'Languages',
    'k2': 'Screens',
    'k3': 'Servers',
    'k4': 'Data',
    'k5': 'Method',
    'k5d': 'Agile / Scrum, Git, Jira, automatic tests, continuous integration',
    's.cert': 'Certificates',
    's.lang': 'Languages',
    'l1': 'Malagasy <span>native</span>',
    'l2': 'French <span>B2</span>',
    'l3': 'English <span>B2</span>',
    's.more': 'Outside work',
    'h.hike': 'Hiking',
    'h.read': 'Reading'
  };

  const html = document.documentElement;
  const descMeta = document.querySelector('meta[name="description"]');
  const fr = { 'meta.title': document.title, 'meta.desc': descMeta ? descMeta.content : '' };
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const htmlNodes = [...document.querySelectorAll('[data-i18n-html]')];
  const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')].map((el) => ({
    el, pairs: el.dataset.i18nAttr.split(',').map((p) => p.trim().split(':'))
  }));
  textNodes.forEach((el) => { fr[el.dataset.i18n] = el.textContent; });
  htmlNodes.forEach((el) => { fr[el.dataset.i18nHtml] = el.innerHTML; });
  attrNodes.forEach(({ el, pairs }) => pairs.forEach(([attr, key]) => { fr[key] = el.getAttribute(attr); }));

  const langButtons = [...document.querySelectorAll('.lang__btn')];
  const pdf = document.getElementById('pdf');
  const back = document.querySelector('.bar__back');

  function setLang(lang) {
    const dict = lang === 'en' ? en : fr;
    const t = (key) => (key in dict ? dict[key] : fr[key]);
    textNodes.forEach((el) => { el.textContent = t(el.dataset.i18n); });
    htmlNodes.forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    attrNodes.forEach(({ el, pairs }) => pairs.forEach(([attr, key]) => el.setAttribute(attr, t(key))));
    html.lang = lang;
    document.title = t('meta.title');
    if (descMeta) descMeta.content = t('meta.desc');
    langButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    pdf.href = `assets/cv/Aro-Rajaonarivelo-CV-${lang}.pdf`;
    back.href = lang === 'en' ? 'index.html?lang=en' : 'index.html';
    try { localStorage.setItem('aro-lang', lang); } catch (e) { /* stockage refusé */ }
  }

  langButtons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  document.getElementById('print').addEventListener('click', () => window.print());

  let saved = null;
  try { saved = localStorage.getItem('aro-lang'); } catch (e) { /* stockage refusé */ }
  const asked = new URLSearchParams(location.search).get('lang');
  const start = ['fr', 'en'].includes(asked) ? asked
    : ['fr', 'en'].includes(saved) ? saved
    : (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
  if (start !== 'fr') setLang(start);
})();
