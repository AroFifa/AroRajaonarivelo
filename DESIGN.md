---
name: Aro Rajaonarivelo · Portfolio
description: One architect-designed villa, cut open at dusk, then visited room by room.
colors:
  light: "#ffcf70"
  light-hi: "#ffe3a6"
  night: "#17223f"
  dusk: "#3b3568"
  dusk-low: "#232853"
  deep: "#0b1022"
  garden: "#27564a"
  clay: "#c4563c"
  pool: "#2ab0bd"
  glass: "#bfeef2"
  ink: "#0d0e11"
  paper: "#f3efe6"
  concrete: "#d6d8d3"
  formwork: "#c8cbc5"
  sky-2: "#2b2c5b"
  sky-3: "#5a4576"
  sky-4: "#b55f6b"
  sky-5: "#ef8f5c"
  sky-6: "#f7b56d"
  sun: "#ffe8b0"
  hill-far: "#5d3f68"
  hill-near: "#3d2b52"
  earth: "#10171a"
  court: "#2f5f8f"
  concrete-shade: "#3d4147"
  mist: "#c9cde0"
  moss: "#dbe7df"
  sheet: "#ffffff"
  sheet-text: "#17191d"
  sheet-soft: "#4f5663"
  sheet-blue: "#2b4c9b"
  sheet-blue-tint: "#d6e0f5"
  sheet-blue-wash: "#eef2fb"
typography:
  display:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.5rem, 1rem + 2vw + 2.2vh, 4.6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.9rem, 1.15rem + 2.7vw, 3.3rem)"
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.7rem, 1.2rem + 1.8vw, 2.6rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 600
  lead:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.3rem, 1rem + 1.2vw, 1.8rem)"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.94rem + 0.28vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
  label:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    letterSpacing: "0.13em"
  button:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "0.03em"
  sheet-title:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "23pt"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  sheet-heading:
    fontFamily: "Jost, Century Gothic, Trebuchet MS, sans-serif"
    fontSize: "10.4pt"
    fontWeight: 700
    letterSpacing: "0.03em"
  sheet-body:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "9.1pt"
    fontWeight: 400
    lineHeight: 1.46
rounded:
  none: "0"
  sm: "2px"
  phone: "1.35rem"
  sheet-icon: "1.8mm"
  sheet-shape: "3.4mm"
  sheet-photo: "5mm"
spacing:
  beam: "3.75rem"
  strip: "10rem"
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  section: "clamp(4rem, 9vw, 8rem)"
  wrap: "78rem"
components:
  button-lit:
    backgroundColor: "{colors.light}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.35rem"
    height: "3rem"
  button-lit-hover:
    backgroundColor: "{colors.light-hi}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.35rem"
    height: "3rem"
  button-big:
    padding: "1rem 1.7rem"
    height: "3.5rem"
  beam:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "{spacing.beam}"
  lang-switch:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
    rounded: "{rounded.none}"
    height: "2.5rem"
    width: "2.75rem"
  lang-switch-active:
    backgroundColor: "{colors.light}"
    textColor: "{colors.ink}"
  level-mark:
    backgroundColor: "{colors.ink}"
    textColor: "#a9adb8"
    typography: "{typography.label}"
    padding: "0.95rem 0.6rem 0.95rem 2.1rem"
  level-mark-current:
    textColor: "{colors.light}"
  screen-tab:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.95rem"
    height: "2.75rem"
  screen-tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  stack-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.22rem 0.6rem"
  step-number:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    size: "2.6rem"
  formwork-wall:
    backgroundColor: "{colors.formwork}"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.sheet-text}"
    typography: "{typography.sheet-body}"
    padding: "10mm 15mm 9mm"
    width: "210mm"
    height: "297mm"
---

# Design System: Aro Rajaonarivelo · Portfolio

## Overview

**Creative North Star: "The Villa at Dusk"**

The site is one large house drawn by an architect. The home screen shows the house cut open (a section drawing) at sunset. Then the visitor walks through the rooms. Each room is one part of the story: the studio shows the apps, the plan shows the method, the living room shows the career, the library and the garden show the person, the front door is the contact.

Every surface uses the same materials. There is a sky that goes from coral to deep night. There is pale grey concrete. There are solid black cut walls. There is warm yellow light in the windows. The plan adds garden green, clay red and pool turquoise. Thin drawing lines, level marks and room names in capitals come from the language of architect drawings.

The CV is the one place with its own look. The owner asked for the look of his earlier CV: royal blue, rounded shapes, a cut-out photo on a blue shape. It keeps the two fonts of the house. It is a white A4 sheet. On screen the sheet lies on the night sky. On paper only the sheet prints.

**Key Characteristics:**
- One house, many rooms: each section has its own material as background.
- One light: warm yellow is the only added colour for actions and active states.
- Black is structure: the top beam, the side wall, the frames and the cut walls.
- Square shapes and thick ink borders. Only the phone screen has round corners.
- Two fonts: Jost for what is drawn or named, Figtree for sentences.
- Real app screens are the proof. Drawings are inline SVG, not stock pictures.

## Colors

The palette is a house at sunset: a dark sky, grey concrete, black walls and one warm light.

### Primary
- **Window Light** (`light`): the action colour on dark rooms. It fills the main button, the active language, the current level mark, the focus ring and the text selection. It also colours dates in the career stair and the links at the front door.
- **Bright Window** (`light-hi`): the hover state of the lit button. It is also the top of the portrait backdrop.

### Secondary
- **Night Sky** (`night`): the top of the home sky and the library background.
- **Dusk Violet** (`dusk`) and **Low Dusk** (`dusk-low`): the living room sky. The page goes from `dusk` to `dusk-low`, then to `night`.
- **Deep Night** (`deep`): the front door section and the screen behind the CV sheet. It is the darkest sky.

The home sky is one gradient, from top to bottom: `#17223f`, `#2b2c5b`, `#5a4576`, `#b55f6b`, `#ef8f5c`, `#f7b56d`. The stars are 1.2 to 1.8 px white dots.

### Tertiary
- **Garden Green** (`garden`): the background of the plan section and of the hiking plate.
- **Clay Court** (`clay`): the tennis court in the plan and in the garden plates.
- **Pool Turquoise** (`pool`): the water in the section drawing and in the plan.
- **Window Glass** (`glass`): the thin glass lines in the drawings.

### Neutral
- **Cut Wall Ink** (`ink`): the top beam, the side wall, the frames around screens, the cut walls in the drawings, and all text on concrete.
- **Drawing Paper** (`paper`): text and drawing lines on dark rooms. Dividers use it at 14 % to 35 % opacity.
- **Raw Concrete** (`concrete`): the studio background, the slabs in the drawings, the stair line and the shelf.
- **Formwork Concrete** (`formwork`): the wall behind the app screens. It carries a grid of joints (14rem by 8rem) and small tie holes.
- **Concrete Shade** (`concrete-shade`): second-level text on concrete.
- **Mist** (`mist`): second-level text on the night rooms.
- **Moss** (`moss`): second-level text on garden green.
- **Sheet White** (`sheet`), **Sheet Text** (`sheet-text`), **Sheet Soft** (`sheet-soft`): the CV only. White paper, near-black titles, grey text.
- **CV Blue** (`sheet-blue`) and **CV Blue Tint** (`sheet-blue-tint`): the CV only. Blue for the name, the section headings, the links, the photo shape, the contact squares and the corner shapes. The tint is for thin lines and the shadow shape behind the photo. **CV Blue Wash** (`sheet-blue-wash`) is the pale ground of the lead block only.

Each app also brings its own colour as a small square before its name (Appel du dimanche `#1f4f9a`, AroDo `#125b74`, AroDrala `#0e5a43`, AroOrina `#b8431f`). These colours belong to the apps. They are not part of the house palette.

### Named Rules
**The One Lamp Rule.** On the dark rooms, Window Light is the only colour that says "act here" or "you are here". On concrete and on the white sheet, ink or Night Sky does this job (selected tab, focus ring). No other hue is added for actions. Inside drawings, Window Light stays what it is: lamp light (windows, the cut line, the trail, a book spine).

**The Sky Goes Down Rule.** The night rooms follow the order of the sky: dusk, low dusk, night, deep night. A lower room is never lighter than the room above it. Concrete (studio) and garden green (plan) are the two daylight rooms between the sky sections.

**The Cut Wall Rule.** Ink black is structure, not a room background. It is used for the beam, the side wall, frames, borders and cut walls.

## Typography

**Display Font:** Jost (with Century Gothic, Trebuchet MS, sans-serif)
**Body Font:** Figtree (with Segoe UI, system-ui, sans-serif)

Both fonts are self-hosted as variable `woff2` files in `assets/fonts` (latin and latin-ext).

**Character:** Jost is geometric, like lettering on an architect drawing. Figtree is soft and easy to read; it is also the font of Aro's own apps.

### Hierarchy
- **Display** (Jost 600, `clamp(2.5rem, 1rem + 2vw + 2.2vh, 4.6rem)`, line-height 1.02): the one sentence on the home sky. On phones: `clamp(1.85rem, 8.7vw, 2.6rem)`.
- **Headline** (Jost 600, `clamp(1.9rem, 1.15rem + 2.7vw, 3.3rem)`, line-height 1.07): one per room.
- **Title** (Jost 600, `clamp(1.7rem, 1.2rem + 1.8vw, 2.6rem)`, line-height 1.1): the name of each app.
- **Subtitle** (Jost 600, 1.12rem to 1.45rem): steps, stair steps, sub-headings in a room.
- **Lead** (Jost 500, `clamp(1.3rem, 1rem + 1.2vw, 1.8rem)`, line-height 1.3): the promise under an app name, the first sentence of the story.
- **Body** (Figtree 400, `clamp(1rem, 0.94rem + 0.28vw, 1.125rem)`, line-height 1.6): all sentences. Line length stays between 52ch and 62ch.
- **Label** (Jost 500 or 600, 0.78rem to 0.85rem, letter-spacing 0.08em to 0.14em, capitals): level marks, list terms, dates, the CV link, the language switch.
- **Drawing text** (Jost 500 to 700, 13 to 20 SVG units, letter-spacing 0.06em to 0.16em): room names and notes inside the drawings.

On the CV sheet the sizes are in points: name 23pt (first name 500, family name 700 in capitals), section heading 10.4pt in blue capitals, item title 10.8pt (12.4pt in the lead block), body 9.1pt with line-height 1.46, profile 10pt, contact 8pt. Under 66rem of screen width the sheet text goes back to 1rem.

### Named Rules
**The Two Voices Rule.** Jost is for what is drawn or named: headings, labels, buttons, numbers, drawing text. Figtree is for sentences. Do not set a paragraph in Jost capitals.

**The Short Caps Rule.** Capitals are only for short labels, always with letter-spacing of 0.08em or more. Headings stay in sentence case.

## Layout

The page is one column of rooms. Each room is full width and has its own background. The content sits in a wrapper of 78rem at most, with a side gutter of `clamp(1.25rem, 4vw, 4rem)`. Rooms have a vertical padding of `clamp(4rem, 9vw, 8rem)`.

A black beam of 3.75rem stays at the top (sticky). From 75rem of width, a black wall of 10rem is fixed on the right, and the main content leaves this space free. Under 75rem the wall becomes a menu that opens under the beam.

Inside a room, grids are not symmetric: 4/8, 4/7 or 5/7 columns. The small column holds a drawing or a short text. The large one holds the content. Room headers are 48rem wide at most.

The home screen fills the height of the window under the beam. The text sits top left in the sky. The section drawing is fixed to the bottom and takes the full width.

| Width | What changes |
|---|---|
| under 47.5rem | The CV link leaves the beam. The home drawing is cropped on the house (126 % wide) and its labels are hidden. The front door grid becomes one column. |
| under 56rem | In the studio, the phone screen comes first and large, then the desktop screen. Library grids become one column. |
| under 64rem | In the studio, the project boards go from one edge of the screen to the other and scroll sideways. The board cut at the edge says there are more. |
| under 62rem | The plan becomes one column and the floor plan scrolls sideways (46rem wide at least). The career stair becomes a column, each step 0.9rem more to the right. |
| from 75rem | The cut wall with the level marks appears on the right. |

Touch targets are 2.5rem high at least (language switch), 2.75rem for screen tabs and 3rem for buttons.

**The CV sheet.** 210mm by 297mm, padding 10mm 15mm 9mm. Top block: photo (29mm by 34mm) beside the name, the role and the profile. Under it, the contact details in three columns, each with a small blue square and an icon. Then two columns (1.22 to 1) with a gap of 9mm. The current job is the lead block: it sits first, on a pale blue wash with rounded corners, with a larger title. Blue rounded squares leave the page at the bottom corners and on both sides. From 66rem of screen width the sheet is shown at 128 %. Under 66rem it becomes one column of 46rem at most. Print is A4 with no margin and no toolbar.

## Elevation & Depth

Depth comes first from the materials: a room changes colour, a black frame goes around a screen. Shadows are few. They are only under objects that hang or stand in a room. They are soft, they fall down, and they have a negative spread so they stay under the object.

### Shadow Vocabulary
- **Lit button** (`box-shadow: 0 12px 26px -10px rgba(8, 10, 22, .7)`): under the main button. On hover it grows to `0 18px 32px -10px rgba(8, 10, 22, .8)` and the button moves up 2px.
- **Desktop screen** (`box-shadow: 0 26px 44px -22px rgba(13, 14, 17, .65)`): a screenshot hung on the formwork wall.
- **Project board** (`box-shadow: 0 18px 30px -18px rgba(13, 14, 17, .65)`): a small screen hung in the row of boards. On hover it grows to `0 24px 34px -18px rgba(13, 14, 17, .75)` and the board moves up 3px.
- **Phone screen** (`box-shadow: 0 22px 34px -16px rgba(13, 14, 17, .7)`): the phone in front of the desktop screen.
- **Portrait** (`box-shadow: 0 30px 50px -24px rgba(0, 0, 0, .7)`): the framed photo in the library.
- **CV sheet** (`box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .7)`): the paper on the night. Removed in print.
- **Door glow** (`filter: drop-shadow(0 34px 50px rgba(255, 184, 74, .28))`): warm light under the front door drawing. It is the only coloured shadow.

### Named Rules
**The Hung Object Rule.** A shadow means "this object hangs or stands here": a screen, a frame, a sheet, the lit button. Rooms, lists and text blocks never have a shadow.

## Shapes

The house is square. Corners are sharp (0). Buttons and book spines have a very small radius (2px). The phone screen is the only round shape (1.35rem), because a real phone is round.

Borders are ink and thick. Controls have 1.5px to 2px. Frames around screens and pictures have 7px to 10px. The shelf is a 14px concrete line. The career stair is drawn with 3px concrete lines. Dividers between list rows are thin paper lines (1px to 1.5px, 14 % to 35 % opacity).

The signature shape is the **level mark**: a small triangle that points down and sits on a line, as on a section drawing. It marks each room in the side wall.

**The Square House Rule.** New elements have square corners. Use 2px for a button. Use a large radius only for a phone. The CV sheet is the exception: its photo shape (5mm), contact squares (1.8mm) and corner shapes (3.4mm) are rounded, as on the owner's earlier CV.

## Components

### Buttons
Clear and solid, like a lit window.
- **Shape:** almost square (2px radius), 3rem high at least, padding 0.8rem 1.35rem, Jost 600 at 1rem.
- **Lit (primary):** Window Light background, ink text, soft shadow under it.
- **Hover / Focus:** hover goes to Bright Window and moves up 2px (0.35s, ease-out). Active goes back down. Focus is a 3px Window Light outline at 3px distance; on concrete the outline is ink, on the CV sheet it is Night Sky.
- **Line (secondary):** transparent, 2px border in the text colour. Hover adds a paper veil at 14 %.
- **Ink:** ink background, paper text. On concrete only: it opens a live app. Hover goes to the secondary text grey.
- **Big:** 3.5rem high, padding 1rem 1.7rem, 1.15rem text. Used once, at the front door.
- **CV toolbar button:** the same two variants, 2.5rem high, 0.9rem text.

### Contact Form

Only in the entrance room, on the night. Three fields (name, email, message) drawn as lines: border 1.5px Paper at 50%, a 6% Paper fill, 2px corners, Paper text, a Window Light caret. Label above each field, Jost 600 at 0.92rem. Hover: full Paper border. Focus: Window Light border and the page focus ring. The send button is the Lit button, large. While sending it is disabled, turns Mist, and says « Envoi… ». The answer is one line under the button: Window Light when sent, Paper when it failed; the typed text stays after a failure. The email link stays under the form as the way out. Name and email sit side by side from 47.5rem, stacked below.

### Chips
- **Stack chip:** a small outlined label for a technology. Border 1.5px ink at 60 %, no fill, no radius, Jost 500 at 0.82rem. Not clickable.
- **Screen tab:** changes the screens shown for one app. 2.75rem high, 2px ink border, transparent. The selected tab is ink with paper text. Hover adds an ink veil at 10 %.

### Cards / Containers
The system has no card. A room is a full-width band. An app is a block with a 2px ink line on top, not a box.
- **Formwork wall:** the stage behind the screens of one app. Formwork Concrete with joints and tie holes, no border, no radius. The desktop screen takes the width; the phone sits at a bottom corner (19.5 % wide). Every second app is mirrored.
- **Screen frame:** white behind the image, ink border of 10px (desktop) or 7px with a 1.35rem radius (phone). Screens change with a short fade (0.25s).
- **Picture frame:** ink border of 8px to 10px. The portrait adds a 2px concrete outline and a warm yellow backdrop.

### Project Boards
The overview of the studio: one row with a board for each app, above the one app that is open. It keeps the studio short (one app shown, not four).
- **Board:** a link, not a box. A small desktop screen (8:5) in a 7px ink frame with the board shadow, then the app name (Jost 600, 1.2rem) after its colour square, then one line that says what the app is about (0.92rem, secondary grey).
- **Row:** a grid in one line, boards of 12.5rem at least, gap `clamp(1rem, 2vw, 1.75rem)`. When the boards do not fit, the row scrolls sideways and stops on each board (scroll snap). The scrollbar is thin and ink.
- **Chosen board:** full colour, with a level mark (8px sides, 12px high, ink) that sits on a 2px ink line under the row. The other boards are at 66 % until hover or keyboard focus.
- **Behaviour:** a click opens the app under the row and the page does not move. The open app comes in with a short fade (0.45s). A link from the house drawing, or an address with `#app-…`, opens the app and lands on the row.
- **Without JavaScript:** the boards are plain links and the four apps stay one under the other, each with its own 2px ink line. The script hides, never the HTML.

### Navigation
- **Beam:** black sticky bar, 3.75rem, with a thin paper line under it. Left: the name (Jost 600, 1.08rem). Right: the language switch, the CV link (capitals, 0.85rem), and under 75rem a "rooms" button with a 1.5px paper border.
- **Language switch:** two square cells in a 1.5px border. The active one is Window Light with ink text.
- **Level wall:** the list of rooms in capitals (Jost 500, 0.8rem, 0.13em). Each row has a level mark and a thin line. Default colour is grey `#a9adb8`, hover is paper, the current room is Window Light. The current room follows the scroll.
- **Mobile menu:** the same list, full width under the beam, 1rem text. It opens with a short fade and slide (0.25s).

### Level Mark (signature)
A triangle that points down (6px sides, 9px high) in the text colour, on a thin line.

### Numbered Step
A square of 2.6rem with a 2px paper border and a Jost 600 number (1.35rem). Title and text sit to the right. A paper line at 35 % separates the steps.

### Career Stair
Five steps in a row, each one 3.5rem higher than the one before. The top and the riser are 3px concrete lines. The step has a paper veil at 7 %. Each step has a date in Window Light capitals, a title and one sentence.

### Line List
Rows separated by a 1.5px paper line at 25 %. Used for degrees, certificates, the toolkit (label column of 7.5rem) and the books.

### Book Shelf
Four spines of different heights on a 14px concrete shelf. Each spine has its own palette colour and the title written vertically in ink.

### Interactive Drawings
The section and the plan are inline SVG. Rooms are links to the sections. In the section, a room goes to a brighter light on hover. In the plan, a room fills with Window Light on hover or focus. At load, the room lights switch on one after the other, once (0.9s each, 170ms apart, ease-out `cubic-bezier(.16, 1, .3, 1)`). With reduced motion, all animation and smooth scroll are off.

### CV Sheet
The sheet is white. The photo is a cut-out on a CV Blue shape, with a tint shape shifted behind it. Section headings are blue capitals on a 1pt tint line. Rows use thin tint lines (0.6pt). Each contact detail has a blue square with a white line icon, then a label and the value as real text. The text and its order never change with the look, so a machine reads the PDF in order.

## Do's and Don'ts

### Do:
- **Do** give each new section one material from the palette as its full-width background.
- **Do** use Window Light for the main action, the active state and the focus ring on dark rooms. On concrete, use ink or Night Sky. On the CV sheet, use CV Blue.
- **Do** keep night rooms in the order of the sky: `dusk`, `dusk-low`, `night`, `deep`.
- **Do** pick the second-level text colour by room: `concrete-shade` on concrete, `moss` on garden, `mist` on night, `sheet-soft` on the CV.
- **Do** frame real screens and pictures with a thick ink border (7px to 10px).
- **Do** set headings, labels and buttons in Jost, and sentences in Figtree.
- **Do** keep controls at 2.5rem high or more, and buttons at 3rem or more.
- **Do** draw new pictures as inline SVG with the drawing classes (ink, paper line, concrete, cut wall).
- **Do** keep the `prefers-reduced-motion` block that turns all motion off.

### Don't:
- **Don't** add a second action colour. The app colours stay inside the small square before each app name.
- **Don't** round corners above 2px, except for a phone screen.
- **Don't** put a shadow on a room, a list or a text block.
- **Don't** use ink black as the background of a room.
- **Don't** write a heading or a paragraph in capitals. Capitals are for short labels only.
- **Don't** set screen text under 0.78rem.
- **Don't** replay the light animation on scroll. It runs once, at load.
- **Don't** change the CV sheet size or its margins: it must print on one A4 page.
- **Do** keep the CV short: one line for each project, one sentence for the profile. A reader skims it in ten seconds.
- **Don't** put text inside an image or replace a word by a logo on the CV: software that sorts CVs reads only real text.
