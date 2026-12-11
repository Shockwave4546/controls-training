# PID Control Systems — FRC Teaching Guide
### Team 4546 · Dover Shockwave Robotics

An interactive, self-contained web guide teaching PID control with feedforward (kS, kV, kG, kA) and motion profiles, plus FRC robotics applications — built for students at all math levels (Pre-Calc through Linear Algebra).

---

## 📚 What's Included

| File | Description |
|------|-------------|
| `index.html` | Full interactive guide: feedforward calculator, flywheel and elevator worked examples (velocity vs. position control), PID, step simulator, motion-profile simulator, swerve, arm and vision |
| `worksheet.html` | Printable tuning worksheet (feedforward gains first, then the PID tuning log) |
| `exercises.html` | Practice problems with answers (7 sections, the last on feedforward and motion profiles) |
| `snippets.html` | WPILib Java code snippets (including feedforward and motion profiles) — copy-paste ready, with a Command v2 / v3 switch |
| `theme.css`, `theme.js` | Shared colors and the light/dark button (not used by the printed worksheet) |
| `vendor/chart.umd.js` | Chart.js 4.4.1, bundled so the simulator works offline (see `vendor/README.md`) |

---

## 🔗 Hosting and sharing

The web address for this guide is not decided yet (it is moving), so no address is written
here or on the printed worksheet. Once it is set, add it to the top-level `README.md`.

- **Offline / competition:** open any `.html` file directly in a browser. No internet needed, including the simulator chart (Chart.js is bundled in `vendor/`)
- **Pit laptop:** put the folder on a USB drive and run `python -m http.server 8080` for local network access

---

## ✏️ Customizing the Guide

All files are plain HTML/CSS/JavaScript — no build tools, no framework.

- **Change gains in examples** — search for `Kp=`, `Ki=`, `Kd=` in any file
- **Add a new FRC application section** — copy an existing `<section>` block in `index.html`
- **Update code snippets** — edit `snippets.html` directly; code is in `<pre>` blocks
- **Reorder worksheet questions** — each question is a `<div class="q-block">` in `worksheet.html`

---

## 🛠 Tech Stack

- Pure HTML5 / CSS3 / Vanilla JavaScript
- [Chart.js 4.4.1](https://www.chartjs.org/) — bundled in `vendor/chart.umd.js` (MIT License), so no internet is needed
- No build tools, no npm, no framework — just open and go

---

## 📄 License

MIT License, see `LICENSE` here and in the project root. Free to use, share, and modify for FRC educational purposes.  
Built for **Team 4546 · Dover Shockwave Robotics** · Dover, NH. The bundled Chart.js keeps its own MIT notice at the top of `vendor/chart.umd.js`.

*"Ctrl + F, PID" — good luck at competition.*

## AI use

Claude, an AI assistant made by Anthropic, researched and collected the information, and
drafted this guide, including its text, diagrams and code. Shockwave mentors chose the topics,
content and material, structure, format, visual style and interactive features, and review
the guide before it is used with students.

Reviewed by: _pending_

## Look and feel

`theme.css` holds the colors shared by all four pages. It matches the Motors guide: light by
default, dark when the system is set to dark. Add `data-theme="dark"` or `data-theme="light"` to
the `<html>` tag to force one. `theme.js` adds a light/dark button to each page and keeps the choice for the tab and the device. The worksheet stays white and has no button, because it is printed.

