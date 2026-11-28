---
name: DEJOIY Solutions
description: The service docket. Warm white desk, navy ink, ticket-stock colour fields.
colors:
  paper: "#FFFDF5"
  paper-2: "#F6F1E2"
  card: "#FFFFFF"
  ink: "#172554"
  ink-2: "#33406B"
  ink-3: "#55608A"
  charcoal: "#111827"
  yellow: "#FFD23F"
  yellow-soft: "#FFF1BF"
  mint: "#A7F3D0"
  mint-soft: "#DDFBEE"
  sky: "#38BDF8"
  sky-soft: "#D6F1FD"
  orange: "#F97316"
  purple: "#7C3AED"
  purple-soft: "#ECE3FE"
typography:
  display-hero:
    fontFamily: "Bricolage Grotesque Variable, Inter Variable, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 720
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  display-section:
    fontFamily: "Bricolage Grotesque Variable, Inter Variable, sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.6rem)"
    fontWeight: 680
    lineHeight: 1.02
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Inter Variable, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.4vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  paper: "8px"
  photo: "4px"
  field: "6px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(88px, 11vw, 168px)"
  docket-pad: "24px"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 25.6px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "#FFC61A"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  field:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "50px"
  field-focus:
    backgroundColor: "{colors.card}"
  docket:
    backgroundColor: "{colors.yellow-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.paper}"
    padding: "{spacing.docket-pad}"
---

# Design System: DEJOIY Solutions

## Overview

DEJOIY Solutions runs a business's work like a well-kept service docket: every request has a reference, an owner, a status and a person behind it. The site is a warm white desk with navy ink, and the joyful brand colours arrive as ticket stocks that carry whole regions: a service docket, the consultation field, a page intro. Nothing glows, nothing is glass. Depth is paper lifting off a desk.

The signature component is the **docket**: a ticket with a perforated tear line, notched edges, a reference code on its stub and a lift on hover. The signature visual is the **Joy Orbit**: five nodes (People, Customers, Technology, Operations, Growth) around a yellow core, with small paper dockets travelling between them; WebGL on fine-pointer desktop, the same drawing as static SVG elsewhere.

## Colors

### Primary
- **DEJOIY Yellow** `#FFD23F`: the primary action, the hero highlight bar, the consultation field, the scroll progress. Used where a decision or the brand moment lives, never as a page wash outside the consultation band.

### Secondary
- **Ticket stocks** (soft tints carry regions, solids mark small things): Yellow soft `#FFF1BF`, Mint `#A7F3D0` / `#DDFBEE`, Sky `#38BDF8` / `#D6F1FD`, Purple `#7C3AED` / `#ECE3FE` (AI services and case files), Orange `#F97316` (stamps and markers only).

### Neutral
- **Paper** `#FFFDF5` ground, **Paper 2** `#F6F1E2` tone step for secondary buttons, fields and quiet panels, **Card** `#FFFFFF` for documents laid on paper.
- **Ink** `#172554` for type, rules and stamps; **Ink 2** `#33406B` for running secondary copy; **Ink 3** `#55608A` for captions and metadata only.
- **Charcoal** `#111827` for the footer slab.

### Named Rules
- **One ink.** All text is navy on light grounds and warm white on navy or charcoal. No grey text.
- **Stocks carry regions.** A colour appears as a whole surface (docket, band, intro), not as scattered accents.

## Typography

Bricolage Grotesque (self-hosted variable) for display and titles; Inter (self-hosted variable) for text, controls and data. Tabular figures for references.

### Hierarchy
- Hero: clamp(3rem, 7vw, 6rem), 720, leading 0.95, tracking -0.045em, two lines.
- Section: clamp(2.1rem, 4.4vw, 3.6rem), 680, leading 1.02.
- Title (docket, card): 1.45rem, 650.
- Body 17px / 1.6; lede up to 1.3rem.

### Named Rules
- **No eyebrows.** Headings carry their own weight; the legacy `.badge` class renders nothing.
- **Two lines max** for display headlines at every width.

## Layout

Max width 1320px with a fluid gutter (20–48px). Section rhythm `clamp(88px, 11vw, 168px)`. Neighbouring sections change composition: staggered docket rack, navy industry field, single route docket, photo plus reasons, case file, yellow consultation band.

## Elevation & Depth

Surfaces are separated by tone steps (paper, paper-2, card), not borders. Shadows appear only on things that float: hovered dockets and cards (soft drop shadow), the scrolled header, the consultation form sheet.

## Shapes

Paper 8px, photos 4px, fields 6px, buttons and chips fully round. Dockets carry 11px semicircle notches at the tear line and a dashed 2px perforation.

## Components

### Buttons
Yellow pill primary, paper-2 pill secondary (inverts to navy on hover), underlined quiet link. Press scales to 0.98.

### Cards / Containers
White paper sheets on the warm ground, 8px radius, no border; lift 3px with a soft shadow on hover.

### Inputs / Fields
Paper-2 fill, no border; focus turns the field white with a 2px navy inset ring; invalid fields use a warm red ring and a written error below.

### Navigation
Plain bar: wordmark plus "Solutions", six links with a soft pill on hover and yellow-soft for the current page, one yellow action. Mobile: full-width sheet with large display links.

### Docket (signature)
Stock-coloured ticket: photo stub, title, one-line promise, description, tag chips, then a perforated stub with a `DJS-XX` reference and "Explore". Stacks vertically with a horizontal tear on phones.

### Route docket
One white docket with four stages, each pressed with a rotated ring stamp (Discover, Design, Deliver, Improve) that animates in on scroll where scroll timelines exist.

### Inner-page patterns
- **Stage hero:** every top-level page opens on a full stock-coloured band (sky for services and industries, mint for careers and people, purple for insights, case studies and resources, yellow for about, contact and help) with a two-line display headline, a Bricolage sub-line and a lede.
- **Ticket:** a large vertical docket used as the hero visual on service and help pages, with reference, rows, a perforated foot, status pill and an orange stamp.
- **Trio:** three large statements with short colour bars, used for steps and principles.
- **Measures field:** navy band listing agreed measures in display type, always with the "planning measures, not guarantees" note.
- **Rail:** horizontally scrolling mini-dockets for related services.
- **Panels, portraits, job rows, article layout, feature card:** see `styles/globals.css`, section "Inner pages".

### Service and trust patterns
- **Local nav:** sticky in-page section bar on service pages (Overview, How it works, Scope, Quality, FAQs, Enquire), last link in yellow.
- **Checklist, deliverable tickets, escalation ladder, tri-panels (Technology / Human oversight / Escalation), FAQ accordion.**
- **Confirmed cards:** Trust Centre facts carry a green "Confirmed" stamp. Use the stamp only for facts the owner has confirmed.
- **Joy Orbit:** seven labelled parts as buttons; the selected part is highlighted and explained in a panel below with one link.

## Do's and Don'ts

### Do:
- Keep the original DEJOIY wordmark untouched and follow it with "Solutions" in Bricolage.
- Label illustrative content as illustrative.
- Give every section a different composition from its neighbours.

### Don't:
- Invent client logos, statistics, testimonials or certifications.
- Use gradients, glass, glows or hard offset shadows.
- Add small uppercase labels above headings.
