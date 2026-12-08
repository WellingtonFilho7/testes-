---
name: Projeção bíblica
description: Operator console for projecting Bible readings at Brasil de Joelhos home meetings
colors:
  action-indigo: "#4f5bd5"
  action-indigo-hover: "#4450c4"
  selection-indigo: "#4752c4"
  selection-wash: "#eef0fd"
  live-green: "#167a3e"
  live-ring: "#22a05a"
  live-wash: "#e8f6ee"
  attention-amber: "#a75a06"
  attention-wash: "#fdf5e6"
  error-red: "#c2261f"
  error-wash: "#fdeeee"
  ink: "#18181b"
  muted-ink: "#5f5f69"
  control-line: "#a1a1aa"
  hairline: "#e4e4e7"
  stage-ground: "#f4f4f5"
  surface: "#ffffff"
  dark-stage-ground: "#0e0e10"
  dark-surface: "#161618"
  dark-raised: "#1c1c1f"
  dark-hairline: "#2a2a2f"
  dark-ink: "#ececef"
  dark-muted-ink: "#a0a0aa"
  dark-action-indigo: "#5e6ad2"
  dark-selection-indigo: "#9aa2f5"
  dark-live-green: "#4cc38a"
  dark-attention-amber: "#f2b759"
  dark-error-red: "#f08a8a"
typography:
  title:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  pill: "99px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action-indigo}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.action-indigo-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "38px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "40px"
  segmented-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  mode-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.live-green}"
    rounded: "{rounded.sm}"
---

# Design System: Projeção bíblica

## Overview

The category standard played straight, at the craft level of ProPresenter (operator layout) and Linear / Notion (neutral precision). A full-height app shell: a white work sidebar on the left, a tinted stage on the right where the live screen is the largest object. Light by default because the meeting room is lit; a matched dark theme sits behind the sun/moon toggle in the top bar and is remembered per computer (`pb-theme`). The projected screen keeps its own user-configured look and is not themed.

## Colors

Restrained: zinc neutrals plus one indigo accent, with state colors that each carry exactly one meaning.

### Primary
- **Action Indigo** (#4f5bd5; dark #5e6ad2): the one filled button per context (Projetar próximo, Abrir telão while closed, Iniciar no telão). White text.
- **Selection Indigo** (#4752c4; dark #9aa2f5) on **Selection Wash** (#eef0fd; dark #1f2142): Próximo caption and frame ring, current strip/queue item, focus ring, links.

### State
- **Live Green** (#167a3e text, #22a05a ring, #e8f6ee wash): only "no telão" and "conectado": the live frame, connection badge, active mode, live strip item.
- **Attention Amber** (#a75a06, wash #fdf5e6): the telão is closed or needs reconnecting, and the clicker is paused.
- **Error Red** (#c2261f, wash #fdeeee): real errors only.

### Neutral
- **Ink** #18181b, **Muted Ink** #5f5f69 (6:1), **Control Line** #a1a1aa (field borders), **Hairline** #e4e4e7 (dividers), **Stage Ground** #f4f4f5, **Surface** #ffffff. The dark theme mirrors each role (see the frontmatter `dark-*` keys).

### Named Rules
- **One meaning per hue.** Green never decorates, indigo never means live, red never means anything but error.
- **The toast is inverse.** Near-black (#18181b) in light mode, #26262b in dark.

## Typography

Atkinson Hyperlegible Next (variable, self-hosted, SIL OFL), chosen for at-a-glance reading by operators of any age; Segoe UI is the fallback. Tabular numerals for counts, screen numbers and references.

### Hierarchy
- **Title** (650, 1.1–1.3rem): section titles in the drawer and Quiosque.
- **Body** (400, 15px, 1.55): forms, hints.
- **Label** (600, .85rem): field labels and monitor captions (sentence case, never uppercase kickers).

## Layout
- Top bar 56px, sticky: breadcrumb wordmark "Brasil de Joelhos / Projeção bíblica" left; status badge, Abrir telão, theme toggle, Configurações right.
- `main` is a 2-column grid: sidebar `minmax(360px,420px)`, stage `1fr`, each scrolling independently at viewport height.
- Stage: monitors grid `3fr` (No telão) : `2fr` (Próximo); a controls panel; a sticky status bar with the clicker state.
- Under 900px everything stacks, stage first. Under 620px the top bar wraps and Configurações becomes icon-only.

## Elevation & Depth
Flat with hairlines; shadows are small and structural.
- **Control** (`0 1px 2px rgba(24,24,27,.06)`): resting buttons, selected segments, the controls panel.
- **Pop** (`0 12px 32px -8px rgba(24,24,27,.22), 0 2px 6px rgba(24,24,27,.06)`): the drawer and the toast.
- **Monitor** (`0 8px 24px -10px rgba(0,0,0,.35)`): preview frames.

## Shapes
8px controls, 10px panels, 6px segments, pills only for the status badge, chips and history.

## Components

### Buttons
- **Primary:** Action Indigo with white text; 52px in the transport row.
- **Secondary:** a white surface, a 1px hairline and the control shadow; hover uses the subtle grey.
- **Quiet / ghost:** no border; muted text that darkens on hover.

### Segmented controls
The tabs (Leitura / Lista / Quiosque) and the modes (Leitura, Descanso, Tela preta) share one pattern:
- the track is #f4f4f5 with 3px padding;
- the selected segment is white with a hairline and the control shadow;
- an active mode adds a green border, green text and a green dot.

### Monitor frames
- The preview is black at 16:9, with an outline ring and a 3px offset.
- Próximo: a 2px indigo ring.
- No telão: a 3px green ring.
- Telão fechado: a dashed amber ring, with the content dimmed to 45%.
- Nothing prepared: a dashed grey ring.

### Inputs
- 40px tall, a 1px Control Line border, 8px radius.
- Focus: indigo border plus a 3px Selection Wash ring.
- Invalid: red border.

## Do's and Don'ts

### Do:
- **Do** keep exactly one filled indigo button per area.
- **Do** theme every new color through the `--color-*` custom properties for both `:root` and `:root[data-theme=dark]`.
- **Do** use sentence-case labels; captions name the thing ("No telão", "Próximo").

### Don't:
- **Don't** use red for anything but errors (user commitment).
- **Don't** put cards inside the sidebar; group with spacing, hairlines and `details`.
- **Don't** theme the projected screen from the operator theme; it has its own appearance settings.
