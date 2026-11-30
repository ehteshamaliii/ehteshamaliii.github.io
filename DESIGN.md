---
name: Ehtesham Ali
description: A portfolio built as a broadcast program guide. Tune to a channel, watch the product demo.
colors:
  ground: "#141d31"
  navy: "#1d2a44"
  panel: "#25365a"
  panel-raised: "#2c406a"
  guide-blue: "#425b87"
  banner-blue: "#5d78a1"
  tick-blue: "#7891b4"
  rule-blue: "#98adc7"
  rule: "#33466d"
  rule-strong: "#4a6290"
  on-field: "#e4ebf5"
  paper: "#eef2f8"
  text: "#dfe6f1"
  muted: "#a3b3cc"
  signal: "#f2c14e"
  signal-hover: "#f6cf6b"
  signal-ink: "#1a1407"
  screen-black: "#0a0f1b"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 5vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.6vw, 2.9rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.05
    fontVariation: "'wdth' 118"
  lede:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.3vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 104"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 76"
  numeral:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 118"
rounded:
  tag: "4px"
  control: "6px"
  badge: "8px"
  panel: "10px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "28px"
  2xl: "48px"
  3xl: "64px"
  gutter: "clamp(16px, 3vw, 40px)"
  max: "1440px"
components:
  button-tuner:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "42px"
  button-tuner-hover:
    backgroundColor: "{colors.panel-raised}"
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "42px"
  button-signal-hover:
    backgroundColor: "{colors.signal-hover}"
  guide-row:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "10px"
  guide-row-hover:
    backgroundColor: "{colors.panel}"
  guide-row-current:
    backgroundColor: "{colors.guide-blue}"
    textColor: "{colors.paper}"
  channel-badge:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.badge}"
    size: "64px"
  lane-band:
    backgroundColor: "{colors.guide-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    padding: "14px 0"
  program-block:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.badge}"
    padding: "8px"
  program-block-hover:
    backgroundColor: "{colors.panel}"
  meta-panel:
    backgroundColor: "{colors.guide-blue}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "6px 20px"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.muted}"
    rounded: "{rounded.tag}"
    padding: "3px 9px"
  chip-on-field:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.text}"
  top-bar:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    height: "68px"
---

# Design System: Ehtesham Ali

## Overview

**Creative North Star: "The Program Guide"**

Every product on this site already exists as a 20-second demo, so the site behaves like a cable program guide: a screen that is always playing, a ruled list of numbered channels beside it, and a full schedule below where each program's block is as wide as its real run time. The visitor tunes, watches, then contacts. Nothing is decorated to look like a portfolio; it is organised to look like a schedule.

The world is flat and dark. Depth comes from stepping through four navy tones and one mid guide-blue field, separated by 1px rules, never from shadows or gradients. One warm signal yellow marks what is on now, where the keyboard is, and the single primary action in each contact cluster. Type is one family, Archivo Variable, played across its width axis: stretched wide for names and channel numbers, condensed for buttons, labels and stack lines, normal for reading.

The user's binding rejections apply to every surface: no gradients, no glows, nothing that reads AI-made (no kickers or eyebrows above headings, no section numbers, no pulse dots, no dot grids, no coloured side bars, no monospace used as decoration). Every link and button shows `cursor: pointer`; disabled controls show `not-allowed`.

**Key Characteristics:**
- Flat navy ground with guide-blue fields; tonal layering instead of shadows.
- One signal yellow, rare on purpose: now, focus, primary action, pointer target.
- One typeface on a width axis: wide 118 for identity, condensed 76 for controls, 100 for reading.
- Tabular numerals for channel numbers, run times, dates and phone numbers.
- Ruled lists with fixed rows; rounded-rect tuner buttons.
- Real demo video and screenshots are the only imagery.

## Colors

A flat broadcast-guide palette: deep navies, the GitHub banner blues as fields and rules, and one warm yellow signal.

### Primary
- **Signal Yellow** (`signal`): the "now" colour. Fills the current channel badge (now-playing number, current guide row number, case-study channel number), the on-screen channel OSD, the live Islamabad clock time, the focus ring (2px outline, 3px offset), text selection, and the one primary button in each contact cluster (Email in the top bar, Case study under the screen, Email in About and the case-study CTA). On hover it outlines pointer targets (program blocks, site screenshots, pager cards) and colours link underlines.
- **Signal Hover** (`signal-hover`): hover fill for the signal button only.
- **Signal Ink** (`signal-ink`): text on any yellow fill. Never use paper or navy text on yellow.

### Secondary
- **Guide Blue** (`guide-blue`): the brand banner blue used as a solid field. It marks structure that belongs to the guide itself: the guide list header, the current guide row, the category band above each schedule lane, the case-study meta panel, and the scrollbar thumb. Text on it is paper or on-field.
- **On-Field Mist** (`on-field`): secondary text sitting on guide-blue (guide hint, lane totals, meta panel `dt` labels, current-row run time).

### Tertiary
- **Banner Blue** (`banner-blue`): part of the profile banner ramp; declared but currently has no role in the build. Keep it in reserve for a guide-blue hover state rather than inventing a new blue.
- **Tick Blue** (`tick-blue`): schedule ruler time ticks, the link underline colour at rest, and the external-link arrow on site cards.
- **Rule Blue** (`rule-blue`): channel numbers at rest, taglines under names, CV dates, pager channel numbers. The quiet numeric voice.

### Neutral
- **Ground Navy** (`ground`): page background and theme colour.
- **Navy** (`navy`): raised surfaces sitting on ground: top bar, footer, screen and guide frames, program blocks, quote, pager cards, chips on a guide-blue field.
- **Panel** (`panel`) and **Panel Raised** (`panel-raised`): tuner button fill and its hover; guide-row and program-block hover; chip fill.
- **Rule** (`rule`) and **Rule Strong** (`rule-strong`): 1px dividers between guide rows, CV entries, case-study points and frames; strong rules on button borders and the schedule ruler baseline.
- **Paper** (`paper`): headings, names, emphasised text.
- **Text** (`text`): body copy.
- **Muted** (`muted`): taglines in rows, stack lines, captions, footer, secondary notes.
- **Screen Black** (`screen-black`): letterbox behind video only.

### Named Rules
**The One Signal Rule.** Yellow means "now, here, or do this". It is never a background for a section, never a decorative accent, never a second hue in a heading. If more than one yellow fill competes in a cluster, one of them is wrong.

**The Field Rule.** Guide blue is a solid field, not a tint and not a gradient stop. It belongs to guide structure (header, current row, lane band, meta panel), and text on it is paper or on-field mist only.

**The Flat Field Rule.** No gradients anywhere: not on fields, buttons, overlays or images. Translucency is allowed only for the OSD and sound control laid over a playing video.

## Typography

**Display Font:** Archivo Variable (with Archivo, system-ui, sans-serif)
**Body Font:** Archivo Variable, same family
**Label/Mono Font:** none. Numerals use Archivo's tabular figures, not a monospace face.

**Character:** A single grotesque that changes its width to change its job, the way a broadcast guide sets wide station idents over condensed listings. Wide 800 reads as identity; condensed uppercase reads as a control; normal width reads as prose.

### Hierarchy
- **Display** (800, clamp(2.2rem, 5vw, 4.4rem), 1.05, wide 118, -0.03em): the product name on a case-study page.
- **Headline** (800, clamp(1.8rem, 3.6vw, 2.9rem), 1.05, wide 118, -0.025em): section headings on the home page ("The full schedule", "Client websites", "Work with me"). The now-playing product name uses the same voice at clamp(1.9rem, 3.4vw, 3rem).
- **Title** (800, 1.15–1.35rem, wide 118): schedule lane category, guide list title, "What it does", "Screens", CV employer, pager names.
- **Lede** (500, clamp(1.35rem, 2.3vw, 2rem), 1.3, wdth 104, max 34ch): the one-paragraph intro below the tuner. Case-study intros use a smaller lede at clamp(1.15rem, 1.7vw, 1.4rem), 1.45, max 60ch.
- **Body** (400, 1rem, 1.55): blurbs and paragraphs, held to 46–64ch.
- **Label** (600, 0.9rem, 1, condensed 76, 0.04em, uppercase): tuner buttons. Smaller variants: sound toggle (0.75rem, 0.08em), meta-panel `dt` field names (0.78rem, 0.12em), clock (0.85rem, 0.04em).
- **Numeral** (800, wide 118, tabular): channel numbers in rows (1.05rem), badges (1.9rem now-playing, 2.2rem case study), OSD (2.4rem). Run times, rulers, dates and phone numbers use tabular figures at body weight.
- **Row name** (700, wdth 100): guide row and program-block names; the reading width, so 23 names scan cleanly.

### Named Rules
**The Width Axis Rule.** Hierarchy is carried by `wdth` and weight, not by extra families. Wide for who and which channel, condensed for controls and metadata, normal for reading. Never add a second typeface.

**The Tabular Figures Rule.** Any number a visitor compares (channel, run time, date, phone) is tabular. Numbers are never set in monospace for flavour.

**The No Kicker Rule.** Uppercase tracked text is for controls and data-field names inside a panel. It never sits above a heading as an eyebrow.

## Layout

One centred container (max 1440px) with a fluid gutter (clamp(16px, 3vw, 40px)). The first viewport is a two-column tuner: the screen and now-playing panel take about 62% (1.65fr), the channel guide the rest (min 300px), with a 20px gap; the guide stretches to the screen's height and scrolls internally.

Below the fold the page runs as broadcast blocks: a single lede paragraph, then the full schedule. Each schedule lane is a full-bleed guide-blue band with the category name and its total run time, then a horizontally scrolling timeline whose left padding aligns with the container. A ruler marks every 30 seconds, and each program block's width is its real demo length times `--sec` (13px per second on desktop, 10px on phones). Then the client-websites section (showreel plus an auto-fill grid, min 300px columns), then About as two columns (pitch and contact on the left, ruled CV on the right).

Case-study pages stack: back link, channel badge with title, full-width video, then a 1.5fr / 1fr split of prose and the meta panel, a screens grid (first still full width, then two columns), a ruled CTA strip, and a previous/next channel pager.

Vertical rhythm between home sections steps up as the page goes on (56, 72, 96, 112px); component gaps come from 6/8/14/20/28/48/64px.

Responsive: below 1060px the tuner and About stack to one column and the guide caps at 460px tall; below 1000px the clock hides; below 760px the top bar stops sticking and the four contact buttons become an equal four-column grid without icons; below 700px the screen and guide go edge to edge with no radius or side borders, and action buttons stretch to full width.

### Named Rules
**The Run Time Rule.** In the schedule, width is data. A program block is as wide as its demo runs; never equalise them into a card grid.

**The Ruled Rows Rule.** Lists that a visitor scans (guide channels, CV, case-study points, meta fields) are fixed rows separated by 1px rules, not cards.

## Elevation & Depth

The system is flat with tonal layering and has no box-shadows. Depth is a stack of fills: ground at the bottom, navy for frames and blocks, panel for controls and hover, guide-blue for guide structure, and yellow for what is live. Every frame is a 1px rule (`rule`, or `rule-strong` on controls). The only translucent surfaces are the channel OSD and the sound toggle, which sit over video on an 82% screen-black.

### Named Rules
**The No Shadow Rule.** Nothing casts a shadow and nothing glows. A surface rises by moving one step up the navy ladder and gaining a rule, and a hover is shown by a fill change or a yellow outline, never a lift.

## Shapes

Gently rounded rectangles throughout, scaled to the size of the object: 4px for chips and the current-row number tile, 6px for tuner buttons, guide rows, the OSD and the focus ring, 8px for channel badges, program blocks and stills, 10px for large frames (screen, guide, quote, meta panel, pager cards, video). On phones the screen and guide lose their radius and side borders to run edge to edge. Images are cropped to fixed ratios (16:9 video, 16:10 stills and site shots, top-anchored for websites).
## Components

### Buttons (tuner buttons)
Rounded-rect tuner buttons, like the keys on a set-top remote: firm, condensed and uppercase.
- **Shape:** rounded rectangle (6px), 42px minimum height, 16px side padding, 1px `rule-strong` border.
- **Default (tuner):** panel fill, paper text, label type, optional 17px line icon before or after the label.
- **Signal:** yellow fill and border, signal-ink text. One per contact cluster; it is the action to take.
- **Hover / Focus:** tuner moves to panel-raised and its border to tick-blue; signal moves to signal-hover. Colour transitions run 0.2s on the out-expo ease. Focus is the global 2px yellow outline at 3px offset.
- **Sound toggle:** a small variant over the video (0.75rem, 0.08em tracking, translucent screen-black); when pressed it fills yellow.
- **Cursor:** `pointer` on every link, button, summary and labelled control; `not-allowed` when disabled or `aria-disabled`.

### Chips
- **Style:** 4px radius, panel fill, 1px rule border, muted condensed 0.8rem text. Used only for skills in the case-study meta panel, where they invert to navy fill with text colour.
- **State:** static; chips are not interactive.

### Cards / Containers
- **Corner Style:** 8px for blocks, 10px for frames.
- **Background:** navy on ground; panel on hover.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px rule; turns yellow on hover for pointer targets (program blocks, site screenshots, pager cards).
- **Internal Padding:** 8px for program blocks, 18–24px for panels.

### Navigation
- **Top bar:** sticky navy bar, 68px, bottom rule. Left: name (800, wide, 1.15rem, paper) over role (muted, condensed). Centre-right: pin icon, "Islamabad" and the live local time in yellow tabular figures. Right: four contact tuner buttons, Email in signal.
- **Footer:** navy with a top rule, muted text, plain underlined links (tick-blue underline turning yellow on hover).
- **Back link:** muted, 600 weight, chevron icon; yellow on hover.
- **Pager:** two navy cards with 10px radius, a muted "Previous channel" / "Next channel" caption and a wide paper name with its tabular channel number; yellow outline on hover.
- **Mobile:** bar unsticks; contact buttons form an equal four-column grid with icons hidden.

### Guide rows (signature)
The channel list beside the screen. Each row is a full-width button: a 42px channel-number column (rule-blue, 800, wide, tabular), name (700, paper) over a one-line tagline (muted, truncated with an ellipsis), and the run time (muted, tabular) at the right. Rows are separated by 1px rules inside a 6px-padded list under a guide-blue header. Hover fills panel. The current row fills guide-blue, its text goes paper, its number becomes a yellow tile with signal-ink, and its run time goes on-field. Up/down arrow keys surf; clicking retunes the screen.

### Now-playing screen (signature)
A 16:9 autoplaying muted demo framed in navy with a 10px radius. On every retune the video plays a 0.42s vertical-collapse cut (scaleY from 1.5%, brief brightness flare) and a yellow channel OSD (CH + wide numeral) fades in at the top right for 1.4s. Under the video: a 64px yellow channel badge, the product name in headline type, tagline in rule-blue, blurb, then a ruled foot with the condensed stack line and two tuner buttons (Case study in signal, Live). With reduced motion the cut is skipped, autoplay stops and native controls appear.

### Schedule lanes (signature)
Per category: a full-bleed guide-blue band (title type, paper) with "N products · m:ss of demos" in on-field. Below it, a horizontally scrolling timeline: a 22px ruler with tick-blue m:ss labels every 30 seconds over a rule-strong baseline, then program blocks whose width is `seconds × --sec`. Each block is a navy card (8px radius, 8px padding) with a 16:10 still, the channel number in rule-blue and the name in paper, then the stack in muted. Hover: yellow border, panel fill, channel number turns yellow.

### Case-study meta panel (signature)
A solid guide-blue panel (10px radius, 6px × 20px padding) holding a definition list: My role, Stack, Group, Skills (navy chips), and Live or Code (link host with an arrow icon, paper, 700). Field names are condensed uppercase on-field labels (0.78rem, 0.12em); fields are separated by 1px on-field rules at 22% opacity.

### Icons
Line icons drawn after the Lucide set on a 24px grid with one 1.75 stroke, round caps and joins, `currentColor`: mail, chat, phone, briefcase, linkedin, github, external arrow, play, pin, chevron left/right. Default size 1.15em; 15–18px inside buttons and links. Decorative icons are `aria-hidden`; an icon given a label becomes `role="img"`. No emoji, no glyph icons, no icon fonts.

## Do's and Don'ts

### Do:
- **Do** keep the ground navy (`#141d31`) and build depth by stepping to navy, panel and guide-blue, with 1px rules.
- **Do** reserve signal yellow (`#f2c14e`) for now-playing state, the focus ring, hover outlines on pointer targets, and one primary button per contact cluster; set signal-ink text on it.
- **Do** use guide-blue (`#425b87`) as a solid field for guide structure: list header, current row, lane band, meta panel.
- **Do** carry hierarchy with Archivo's width axis: `wdth` 118 at 800 for names and channel numbers, `wdth` 76 uppercase for buttons and field labels, normal width for prose.
- **Do** set channel numbers, run times, dates and phone numbers in tabular figures.
- **Do** size schedule blocks by real run time (`seconds × --sec`).
- **Do** use the 1.75-stroke line icon set and inline SVG.
- **Do** give every link and button `cursor: pointer` (modal buttons, icon buttons, tabs and pager buttons included) and disabled controls `cursor: not-allowed`.
- **Do** respect reduced motion: no retune cut, no autoplay, native video controls.

### Don't:
- **Don't** use gradients of any kind, glows, or box-shadows.
- **Don't** put kickers or eyebrows above headings, number sections, or add pulse dots or dot grids.
- **Don't** use coloured side bars or left-border accents on cards, quotes or list items.
- **Don't** use monospace as decoration; numbers are Archivo tabular figures.
- **Don't** use yellow as a section background, a heading accent or a decorative marker.
- **Don't** turn the channel guide or the schedule into an equal-size card grid.
- **Don't** invent testimonials, client logos or numbers to fill a layout.
- **Don't** add a second typeface or an icon font.
