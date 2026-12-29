# AroRajaonarivelo

Portfolio and CV of Aro Rajaonarivelo, full-stack developer in Antananarivo.

Online: https://arofifa.github.io/AroRajaonarivelo/

The site is one house: a villa cut open at sunset, then visited room by room.

| Room | What it shows |
|---|---|
| Arrivée | The villa, the main sentence, the contact button |
| Atelier | Four apps: Appel du dimanche, AroDo, AroDrala, AroOrina |
| Plan | How I work, in four steps |
| Séjour | Career, skills, certificates |
| Bibliothèque et jardin | Who I am: books and sport |
| Entrée | Contact |

## Files

| File | Role |
|---|---|
| `index.html` | The portfolio. The French text is written here |
| `cv.html` | The CV, A4, ready to print |
| `assets/css/site.css`, `assets/css/cv.css` | Styles |
| `assets/js/site.js`, `assets/js/cv.js` | Language switch (the English text is here), screen tabs, menu |
| `assets/shots/` | App screenshots, all on invented demo data |
| `assets/cv/` | The CV as PDF, in French and in English |
| `assets/fonts/` | Jost and Figtree, served from the site |
| `PRODUCT.md` | Who the site is for and what it must say |

No install and no build: open `index.html` in a browser, or serve the folder.

## Change a text

1. French: edit the text in `index.html` (or `cv.html`).
2. English: find the same key (`data-i18n="..."`) in `assets/js/site.js` (or `cv.js`) and edit it there.
3. If the CV changed, make the two PDF files again: open `cv.html`, choose the language, then Print > Save as PDF, and save into `assets/cv/`.

## Publish

GitHub > Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
