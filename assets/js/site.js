/* Aro Rajaonarivelo · portfolio
   Trois petites choses : la langue (FR / EN), les écrans des applications, le repère de niveau. */
(() => {
  'use strict';

  /* ───── 1. Langue ─────
     Le français est écrit dans le HTML. L'anglais est ici.
     Une clé manquante garde le texte français. */
  const en = {
    'meta.title': 'Aro Rajaonarivelo · Full-stack developer in Antananarivo',
    'meta.desc': 'Aro Rajaonarivelo, full-stack developer in Antananarivo. I draw the plan, then I build the app: web, mobile, offline.',
    'skip': 'Skip to content',
    'lang.label': 'Language',
    'nav.cv': 'CV',
    'nav.menu': 'Rooms',
    'nav.cvLong': 'The CV',
    'nav.label': 'Rooms of the house',
    'nav.arrivee': 'Arrival',
    'nav.atelier': 'Studio',
    'nav.plan': 'Plan',
    'nav.sejour': 'Living room',
    'nav.biblio': 'Library',
    'nav.entree': 'Entrance',

    'hero.h1': 'I draw the plan.<br>Then I build the app.',
    'hero.p': 'Aro Rajaonarivelo, full-stack developer in Antananarivo. I design and build web and mobile apps that people use every day, even with no Internet.',
    'hero.cta': 'Talk about your project',
    'hero.cta2': 'Visit the studio',
        'hero.svgTitle': 'Section of a villa at sunset',
    'hero.svgDesc': 'A large modern house cut in two. Each lit room leads to a part of the site.',
    'hero.cut': 'SECTION AA′',
    'hero.cutHint': 'Enter through a room',
    'room.entree': 'ENTRANCE',
    'room.biblio': 'LIBRARY',
    'room.biblioShort': 'LIBRARY',
    'room.atelier': 'STUDIO',
    'room.plan': 'PLANS',
    'room.belv': 'LOOKOUT',
    'room.sejour': 'LIVING ROOM',

    'studio.h2': 'The studio: four apps, from plan to screen',
    'studio.p': 'Four apps I designed and built alone, from the specification to the release. The screens show demo data: no real name, no real amount.',
    'tabs.label': 'Screens of the app',
    'boards.label': 'The four apps',
    'appel.kind': 'Attendance for a school',
    'arodo.kind': 'Tasks, turns and habits',
    'arodrala.kind': 'Budget and spending',
    'aroorina.kind': 'Starting a company',
    'work.need': 'The need',
    'work.built': 'What I built',
    'work.hood': 'Under the hood',
    'work.tools': 'Tools',
    'work.hint': 'Tap a screen to see it full size.',
    'work.open': 'Open the app',
    'work.openNote': 'It opens empty: each visitor has their own data, in their own browser.',

    'appel.altDesk': 'Appel du dimanche on a computer: the office dashboard, 15 classes marked out of 18.',
    'appel.altPhone': 'On a phone: a teacher marks each pupil of the group present or absent.',
    'appel.t1': 'Marking',
    'appel.t2': 'Offline',
    'appel.t3': 'The office',
    'appel.promise': 'Take attendance with no network, for eighteen classes.',
    'appel.need': 'Every Sunday, teachers mark their pupils at church, often with no Internet. The school office used to copy paper sheets.',
    'appel.built': 'One app: on the phone to mark attendance, on the computer for the office. The marks wait on the phone, then leave as soon as the network is back. The server decides what each person may do.',
    'appel.hood': 'Installable React app that works offline. API in Rust, PostgreSQL database with 36 migrations, automatic checks each time code is sent.',
    'appel.note': 'Private project, used every Sunday by a school: no public link.',

    'arodo.altDesk': 'AroDo on a computer: the page of the day with tasks, turns and habits.',
    'arodo.altPhone': 'AroDo on a phone, same page of the day.',
    'arodo.t1': 'Today',
    'arodo.t2': 'Turns',
    'arodo.t3': 'Habit',
    'arodo.t4': 'Calendar',
    'arodo.promise': 'The app that knows whose turn it is.',
    'arodo.need': 'One tool for tasks, habits, calendar, notes, and chores shared by two or three people. A missed day must never block today.',
    'arodo.built': 'Every decision is one journal line: done, skipped or missed. Everything else is computed, so everything can be undone. The turn moves when the task is done, not when the date changes.',
    'arodo.hood': 'Installable app, usable with no Internet. Sync is encrypted on the device: the server cannot read anything. Reminders arrive even when the app is closed. Close to 250 tests.',
    'arodo.note': 'I use it every day, on the computer and on the phone.',

    'arodrala.altDesk': 'AroDrala on a computer: summary of the month and the budget in three parts.',
    'arodrala.altPhone': 'AroDrala on a phone: what can be spent today.',
    'arodrala.t1': 'The month',
    'arodrala.t2': 'Goals',
    'arodrala.t3': 'Forecast',
    'arodrala.t4': 'Blurred amounts',
    'arodrala.promise': 'Know how much is left, before you buy.',
    'arodrala.need': 'Replace a budget spreadsheet with a fast app: at the market, with one hand, often in cash, in ariary.',
    'arodrala.built': 'The budget of the month in three parts: needs, unexpected costs, savings. Bills on their real dates, goals funded in priority order, money set aside, and a forecast that never touches the real data.',
    'arodrala.hood': 'No bank link: the data stays on the devices. Amounts are blurred until you tap them. Encrypted backup, fingerprint lock. More than 600 tests.',
    'arodrala.note': 'Made to replace my budget spreadsheet.',

    'aroorina.altDesk': 'AroOrina on a computer: the route in nine stages, with the “You are here” mark.',
    'aroorina.altPhone': 'AroOrina on a phone: the canvas and its hypotheses.',
    'aroorina.t1': 'The route',
    'aroorina.t2': 'The canvas',
    'aroorina.t3': 'A test',
    'aroorina.t4': 'Money',
    'aroorina.promise': 'From an idea to a company, in nine stages.',
    'aroorina.need': 'When you start a company, you do not always know what to do next. Two books give a method; it had to become usable.',
    'aroorina.built': 'A route of nine stages, with “You are here”. Every note on the canvas is a hypothesis: to test, validated or invalidated. You move to the next stage through exit criteria.',
    'aroorina.hood': 'The whole method fits in one configuration file. Usable with no Internet, with a copy for the other devices. 60 tests, only 4 dependencies.',
    'aroorina.note': '“Orina” comes from <i lang="mg">manorina</i>: to found, to build.',

    'plan.h2': 'The plan: how I work',
    'plan.p': 'Before the code, a plan. Every project follows the same four steps.',
    'plan.s1': 'Listen and write',
    'plan.s1p': 'I write the need in your words: who uses the app, where, and what must work. You read it and correct it.',
    'plan.s2': 'Draw',
    'plan.s2p': 'A short specification, the data model, a mock-up you can click. You see the app before it exists.',
    'plan.s3': 'Build',
    'plan.s3p': 'In small lots, each one tested. The app works offline first, then it syncs.',
    'plan.s4': 'Hand over the keys',
    'plan.s4p': 'The release, a user guide, and clean code that someone else can take over.',
    'plan.drawing': 'Plan of the villa. Each room leads to a part of the site.',
    'plan.svgTitle': 'Plan of the villa and its garden',
    'plan.trail': 'to the hills',
    'plan.pool': 'POOL',
    'plan.court': 'TENNIS COURT',
    'plan.hoop': 'HOOP',

    'living.h2': 'The living room: my path',
    'living.p': 'One step after another: studies, internship, first job.',
    'living.e1': 'Bachelor’s degree in computer science',
    'living.e1p': 'IT University, Antananarivo. Development track, grade “Bien” (good). Degree awarded in July 2024.',
    'living.e2t': 'Aug – Nov 2023',
    'living.e2': 'Internship, tax office (Direction Générale des Impôts)',
    'living.e2p': 'A mobile app for local taxation. React Native, Java, Spring Boot, PostgreSQL.',
    'living.e3': 'Master 1 in computer science',
    'living.e3p': 'IT University, Antananarivo.',
    'living.e4t': 'Since April 2024',
    'living.e4': 'Developer at TOMATE',
    'living.e4p': 'Payroll and human resources software. .NET, React, SQL Server, DevExpress.',
    'living.e5': 'MSc Big Data & Artificial Intelligence',
    'living.e5p': 'Degree of ESTIA (France), awarded in June 2026. BIHAR programme, followed at IT University through eBIHAR.',
    'living.tools': 'The toolbox',
    'living.k1': 'Languages',
    'living.k2': 'Screens',
    'living.k3': 'Servers',
    'living.k4': 'Data',
    'living.k5': 'Method',
    'living.k5d': 'Agile / Scrum, Git, Jira, automatic tests, continuous integration',
    'living.certs': 'Certificates',
    'living.langs': 'Malagasy (native), French (B2), English (B2)',
    'living.k6': 'Spoken',
    'living.deg': 'Degrees',
    'living.d1s': 'ESTIA Institute of Technology, France · studies 2024 – 2025 · awarded in June 2026',
    'living.d1p': 'Master of Science accredited by the Conférence des Grandes Écoles. BIHAR programme, followed at IT University through eBIHAR.',
    'living.d2': 'Bachelor’s degree in computer science, development track',
    'living.d2s': 'IT University, Antananarivo · studies 2019 – 2023 · awarded in July 2024 · grade “Bien” (good)',
    'living.d2v': 'Check this degree on the IT University site',
    'living.cv': 'See the full CV',

    'lib.photoAlt': 'Portrait of Aro Rajaonarivelo, smiling, in a black jacket.',
    'lib.h2': 'The library and the garden: who I am',
    'lib.lead': 'As a child I wanted to be an architect. I chose computer science, at IT University, and I kept the reflex: draw the plan before building.',
    'lib.p': 'The rest of the time, I read and I move. The books are on the shelf, sport is in the garden.',
    'lib.b1': 'Small steps every day are worth more than one rare big effort.',
    'lib.b2': 'What blocks the way becomes the way.',
    'lib.b3': 'Listen to what is said, and to how it is said.',
    'lib.b4': 'In a meeting, the body speaks too.',
    'lib.garden': 'In the garden',
    'lib.s1': 'Tennis',
    'lib.s2': 'Hiking',
    'lib.s3': 'Basketball',

    'entry.h2': 'The entrance: ring the bell',
    'entry.p': 'A project, an idea, a question? Write to me here. I answer in Malagasy, French or English.',
    'entry.or': 'Or by email:',
    'form.name': 'Your name',
    'form.email': 'Your email',
    'form.message': 'Your message',
    'form.send': 'Send the message',
    'form.sending': 'Sending…',
    'form.sent': 'Thank you, your message is on its way. I will answer by email.',
    'form.failed': 'The message did not go. Try again, or write to me at the address below.',
    'entry.cv': 'CV',
    'foot.made': 'Drawn and built in Antananarivo.'
  };

  const html = document.documentElement;
  const descMeta = document.querySelector('meta[name="description"]');
  const fr = { 'meta.title': document.title, 'meta.desc': descMeta ? descMeta.content : '' };

  // On garde le français d'origine pour pouvoir y revenir.
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const htmlNodes = [...document.querySelectorAll('[data-i18n-html]')];
  const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')].map((el) => ({
    el,
    pairs: el.dataset.i18nAttr.split(',').map((p) => p.trim().split(':'))
  }));
  textNodes.forEach((el) => { if (!(el.dataset.i18n in fr)) fr[el.dataset.i18n] = el.textContent; });
  htmlNodes.forEach((el) => { if (!(el.dataset.i18nHtml in fr)) fr[el.dataset.i18nHtml] = el.innerHTML; });
  attrNodes.forEach(({ el, pairs }) => pairs.forEach(([attr, key]) => { if (!(key in fr)) fr[key] = el.getAttribute(attr); }));

  const langButtons = [...document.querySelectorAll('.lang__btn')];
  const cvLinks = [...document.querySelectorAll('a[href^="cv.html"]')];

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* stockage refusé : la langue reste pour cette page */ } }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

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
    cvLinks.forEach((a) => { a.href = lang === 'en' ? 'cv.html?lang=en' : 'cv.html'; });
    galleries.forEach((g) => g.describe());
    showFormState();
    store('aro-lang', lang);
  }

  /* ───── 2. Écrans des applications ─────
     Un bouton change l'image de l'ordinateur et celle du téléphone. */
  const galleries = [...document.querySelectorAll('[data-gallery]')].map((root) => {
    const desk = root.querySelector('.shot--desk');
    const phone = root.querySelector('.shot--phone');
    const buttons = [...root.querySelectorAll('.tabs button')];
    const name = root.closest('.work').querySelector('h3').textContent;
    let current = buttons[0];

    function swap(img, src) {
      if (!img || img.getAttribute('src') === src) return;
      img.classList.add('is-swapping');
      const next = new Image();
      const done = () => { img.src = src; img.classList.remove('is-swapping'); const link = img.closest('a'); if (link) link.href = src; };
      next.onload = done;
      next.onerror = () => img.classList.remove('is-swapping'); // l'ancienne image reste
      next.src = src;
    }
    // Après le premier écran, le texte alternatif suit l'onglet choisi.
    function describe() {
      if (current === buttons[0]) return;
      const label = current.textContent.trim();
      desk.alt = `${name} : ${label}`;
      phone.alt = '';
    }
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      current = btn;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      swap(desk, btn.dataset.desk);
      swap(phone, btn.dataset.phone);
      if (btn === buttons[0]) setLang(html.lang); else describe();
    }));
    return { describe };
  });

  /* ───── 3. Menu des pièces et repère de niveau ───── */
  const levels = document.getElementById('rooms');
  const menuBtn = document.querySelector('.beam__menu');
  function closeMenu() { levels.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => {
    const open = levels.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  levels.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  const links = new Map([...levels.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const link = links.get(entry.target.id);
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) seen.observe(s); });
  }

  /* ───── 4. Formulaire de contact ─────
     La page n'a pas de serveur : le message part vers Web3Forms, qui l'envoie par e-mail.
     Sans JavaScript, le formulaire s'envoie quand même (action + method dans le HTML),
     puis le service renvoie ici avec ?sent=1 (champ caché « redirect »). */
  const form = document.getElementById('contact');
  const formStatus = form ? form.querySelector('.form__status') : null;
  const sendBtn = form ? form.querySelector('[type="submit"]') : null;
  let formState = ''; // '', 'sending', 'sent' ou 'failed'

  /* Affiche l'état en cours, dans la langue en cours (appelé aussi quand la langue change). */
  function showFormState() {
    if (!form) return;
    const sending = formState === 'sending';
    form.setAttribute('aria-busy', String(sending));
    sendBtn.disabled = sending;
    sendBtn.textContent = sending ? form.dataset.sending : (html.lang === 'en' ? en : fr)['form.send'];
    formStatus.dataset.state = formState;
    formStatus.textContent = formState === 'sent' ? form.dataset.sent : formState === 'failed' ? form.dataset.failed : '';
  }
  function setFormState(state) { formState = state; showFormState(); }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (formState === 'sending') return;
      const data = Object.fromEntries(new FormData(form));
      delete data.redirect; // l'adresse de retour ne sert que sans JavaScript
      // Piège à robots : case cochée = robot. On dit « envoyé » sans rien envoyer.
      if (data.botcheck) { form.reset(); setFormState('sent'); return; }
      if (!data.access_key) { setFormState('failed'); return; }
      setFormState('sending');
      try {
        const answer = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await answer.json();
        if (!answer.ok || !result.success) throw new Error(result.message || 'refus');
        form.reset();
        setFormState('sent');
      } catch (err) {
        // Pas de réseau, service en panne ou message refusé : le texte tapé reste dans le formulaire.
        setFormState('failed');
      }
    });
    // Retour d'un envoi sans JavaScript (ou avec un vieux script en cache) : on dit « envoyé », puis on nettoie l'adresse.
    const back = new URLSearchParams(location.search);
    if (back.get('sent') === '1') {
      formState = 'sent';
      back.delete('sent');
      const rest = back.toString();
      history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    }
    // Dès que la personne retape, l'ancien message d'état s'efface.
    form.addEventListener('input', () => { if (formState === 'sent' || formState === 'failed') setFormState(''); });
  }

  /* ───── 5. Les planches : quatre applications, une seule ouverte ─────
     Sans JavaScript, les quatre applications restent l'une sous l'autre et les planches
     sont de simples liens. Ici, on n'en garde qu'une ouverte, sous la rangée. */
  const studio = document.getElementById('atelier');
  const row = studio ? studio.querySelector('.boards__row') : null;
  const boards = row ? [...row.querySelectorAll('a')] : [];
  // Dans le dessin de la coupe, les liens sont en SVG : ils n'ont pas de « hash », on lit donc l'attribut.
  const target = (a) => a.getAttribute('href').slice(1);
  const works = new Map(boards.map((a) => [target(a), document.getElementById(target(a))]));

  function openWork(id) {
    if (!works.get(id)) return false;
    works.forEach((work, key) => { if (work) work.hidden = key !== id; });
    boards.forEach((a) => {
      if (target(a) !== id) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current', 'true');
      // la planche choisie reste visible dans la rangée
      const box = row.getBoundingClientRect();
      const mine = a.getBoundingClientRect();
      if (mine.left < box.left || mine.right > box.right) row.scrollBy({ left: mine.left - box.left - parseFloat(getComputedStyle(row).paddingLeft) });
    });
    return true;
  }

  if (boards.length) {
    studio.classList.add('has-boards');
    const wanted = location.hash.slice(1);
    // On arrive de plus loin (une adresse avec #app-…, une pièce de la coupe) : on se pose sur la rangée,
    // la planche choisie sous les yeux et son application juste dessous.
    const land = () => { row.scrollIntoView(); row.querySelector('[aria-current]').focus({ preventScroll: true }); };
    if (openWork(wanted)) land(); else openWork(target(boards[0]));

    // Une planche ouvre son application sans faire bouger la page.
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#app-"]');
      if (!link || !openWork(target(link))) return;
      e.preventDefault();
      history.replaceState(null, '', link.getAttribute('href'));
      if (!row.contains(link)) land();
    });
    window.addEventListener('hashchange', () => { if (openWork(location.hash.slice(1))) land(); });
  }

  /* Sur téléphone, la coupe est plus large que l'écran : on commence sur l'atelier. */
  const drawing = document.querySelector('.arrival__drawing');
  if (drawing && drawing.scrollWidth > drawing.clientWidth) {
    drawing.scrollLeft = drawing.scrollWidth * 0.58 - drawing.clientWidth / 2;
  }

  /* Langue de départ : l'adresse (?lang=en), puis le dernier choix, puis le navigateur. */
  langButtons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const asked = new URLSearchParams(location.search).get('lang');
  const saved = read('aro-lang');
  const start = ['fr', 'en'].includes(asked) ? asked
    : ['fr', 'en'].includes(saved) ? saved
    : (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
  if (start !== 'fr') setLang(start); else showFormState();
})();
