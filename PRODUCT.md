# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The person who runs the screen at a Brasil de Joelhos home meeting (a prayer and Bible reading group in a house). They sit at a laptop in a lit living room, with a second screen or projector (the "telão") showing the reading to the group. During the meeting they need to look down for a second, confirm what is next, and advance without thinking. Before the meeting they prepare a list of readings.

## Product Purpose
Project Bible readings, a rest screen and an image carousel ("quiosque") on a second screen, controlled from one window on the laptop. Success: nobody in the room notices the operator; the right verse is always on screen, at a readable size, with no fumbling.

## Positioning
A single HTML file that works offline, opened from WhatsApp in Chrome or Edge, with no install, no account and no slide software. It searches a reference ("Jo 3:16-18"), splits it into screens automatically and drives a real second monitor.

## Operating Context
- Windows laptop, Chrome or Edge, sometimes offline; the file is passed around on WhatsApp.
- Room lights are on during the meeting.
- Presenter clickers (PageDown/PageUp) and keyboard shortcuts drive it; the mouse is a fallback.
- Portuguese (pt-BR) only.

## Capabilities and Constraints
- Tabs: Leitura (search or paste a reading), Lista (prepared queue), Quiosque (rest image and image carousel). Settings drawer for appearance of the projected screen, offline Bible download, translations import, session export, help.
- Stage: preview of Próximo and No telão, screen strip, Anterior / Projetar próximo, modes Leitura, Descanso, Tela preta.
- Copyrighted translations (NAA, A21, etc.) are never embedded; the user imports them locally.
- Must stay a single file buildable by `projecao-biblica/build.mjs`; fonts embedded in the offline build.
- The look of the projected screen is user-configured in Settings; the operator UI is a separate concern.

## Brand Commitments
- The name "Brasil de Joelhos" stays. Fonts and the rest of the operator UI may change completely (confirmed 2026-12-08).
- The operator UI needs both a light and a dark mode, user-selectable; light is the default because the room is lit.
- Red is reserved for errors.
- Standing preference (2026-12-08): the operator UI follows the category standard, played straight. Craft bar: ProPresenter (operator layout: live and next side by side, transport and modes) and Linear / Notion (neutral precision, clean type, hairline structure). No themed world.

## Evidence on Hand
No logo file beyond the wordmark text. No testimonials or metrics; do not invent any.

## Product Principles
1. The room comes first: nothing the operator does should be visible as a mistake on the telão.
2. One glance tells what is live, what is next, and whether the telão is open.
3. Keyboard and clicker first; every action also has a visible control.
4. Never lose the operator's work: undo over confirm.

## Accessibility & Inclusion
Operators may be older and not tech-savvy: large type, clear labels in plain Portuguese, WCAG AA contrast in both themes, 44px touch targets on touch devices.
