# Shockwave Controls Training

Training guides for Team 4546, Dover Shockwave Robotics.

Open `index.html` to start. Plain HTML, CSS and JavaScript with no build step.

| Folder | Guide | Notes |
|---|---|---|
| `motors/` | Motors and Gears | One self-contained page. Draft, mentor review pending |
| `pid/` | PID Control | Guide, worksheet, exercises and code snippets, from `shockwave4546/PID-Guide` |

## Learning order

1. **Motors and Gears:** pick the motor and ratio, and estimate the voltage needed (kV check).
2. **PID Control:** correct what the estimate misses, such as friction and load changes.

The step between them is feedforward: predict the voltage, then let feedback handle the error.

## Offline use

- `motors/` works offline. Only its source and ReCalc links need internet.
- `pid/` works offline. Chart.js 4.4.1 is bundled in `pid/vendor/`.

## Open items

- [ ] Mentor check of motor figures and calculators
- [ ] Add a short feedforward bridge between the two guides
- [ ] Mentor check of the Command v3 code tabs in `pid/index.html` and `pid/snippets.html` (compiled on WPILib 2027 alpha-8, not run on a robot)
- [ ] Mentor check of the arm example's 9 V output limit and volts-per-radian gains in `pid/index.html` and `pid/snippets.html` before use on a robot
- [ ] `pid/exercises.html` mentions `ChassisSpeeds` (two places), which is `ChassisVelocities` in WPILib 2027 alpha-8. Decide whether to add a note. The worksheet needs no change.

## Notes

- `pid/` is a copy without git history. The original repo and its GitHub Pages site are unchanged.
- `pid/index.html` and `pid/snippets.html` have a Command v2 / v3 switch. v3 means WPILib 2027 alpha-8 (`org.wpilib` imports, `Mechanism`, coroutine commands). Vendor calls (CTRE, REV, PhotonVision) in the v3 tabs are copied from v2 and unchecked against 2027 builds.
- All pages have a light/dark button (not the printed worksheet). The page follows the system setting until the button is used; the choice is then kept for the tab and the device. The code is `pid/theme.js` for the PID pages and is written inline in `index.html` and `motors/index.html`.
- Hosting: the repo is `Shockwave4546/controls-training`. The web address is not set yet, so no address is written in the guides or on the printed worksheet.

## AI use

Claude, an AI assistant made by Anthropic, researched and collected the information, and
drafted these guides, including their text, diagrams and code. Shockwave mentors chose the
topics, content and material, structure, format, visual style and interactive features, and
review the guides before they are used with students.

Reviewed by: _pending_
