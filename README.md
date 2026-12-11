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
- `pid/index.html` loads Chart.js from cdnjs, so its charts need internet.

## Open items

- [ ] Mentor check of motor figures and calculators
- [ ] Add a short feedforward bridge between the two guides
- [ ] Bundle Chart.js locally so the PID simulator works in the pits
- [x] Add AI use notes to the PID pages (same wording as the Motors guide). Mentor still to confirm it is accurate for the PID guide
- [ ] Mentor check of the Command v3 code tabs in `pid/index.html` and `pid/snippets.html` (compiled on WPILib 2027 alpha-8, not run on a robot)
- [ ] Command v3 tabs for `pid/worksheet.html` and `pid/exercises.html` (only the "subsystem" wording touches v2/v3 there; not changed yet)
- [x] License: MIT for the whole project (`LICENSE`, same text as `pid/LICENSE`)

## Notes

- `pid/` is a copy without git history. The original repo and its GitHub Pages site are unchanged.
- `pid/index.html` and `pid/snippets.html` have a Command v2 / v3 switch. v3 means WPILib 2027 alpha-8 (`org.wpilib` imports, `Mechanism`, coroutine commands). Vendor calls (CTRE, REV, PhotonVision) in the v3 tabs are copied from v2 and unchecked against 2027 builds.
- `pid/README.md` still describes deploying the PID guide on its own.
