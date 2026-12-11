# FRC Motors and Gears

An interactive training guide on motors and gearing for Dover Shockwave Robotics (FRC).

**Status:** draft. Mentor review of figures and calculators is still pending.

## Where this fits

Part 1 of the controls training project. See the [project README](../README.md).

## Run it

Open `index.html` in a current browser. There is no build step, server or library.
To publish it, copy the file to any static web host.

The page works offline. Only the source and ReCalc links need internet.

## What is in it

| Tab | Link | Covers |
|---|---|---|
| 1. Motors | `#s1` | Brushed (CIM) and brushless (NEO 2.0): animations, cutaways, commutation, pros and cons |
| 2. Motor curves | `#s2` | Torque, current, power and efficiency; voltage and current limit; vendor and dyno data |
| 3. Gear ratio | `#s3` | Equations, spur gear animation, ratio up to 125:1 |
| 4. MAXPlanetary | `#s4` | 3:1, 4:1, 5:1 stages, stacking and REV's maximum ratios |
| 5. kV check | `#s5` | kV as a first check, friction, reading values on the real robot |
| 6. Practical use | `#s6` | Elevator, arm, intake and flywheel estimates, then ReCalc |

## Where to edit

Everything is in `index.html`: styles first, then one `<section>` per tab, then one script.

| To change | Look for |
|---|---|
| Motor specs | `const M=` |
| Motor model | `function model(` |
| Tab names and order | `const TABS=` |
| Practical use examples and defaults | `const MECH=` and `function calcMech(` |
| Gearbox stacking verdicts and ratings | `function stack(` and `const RATE=` |
| kV check calculator | `function kvCheck(` |
| Source links and AI credit | end of `<main>` |
| Footer buttons | `.site-foot` in the styles and the `<footer>` after `</main>` |
| Light/dark button | `.theme-toggle` in the styles and the first `<script>` in `<head>` |

Motor entries are `[id, name, vendor, dyno]`. Each data set is
`[free speed RPM, stall torque Nm, stall current A, free current A]` at 12 V.
If there is no dyno set, the vendor set is used for both.

Some figures are also written into the page text (kV examples, the vendor/dyno explanation).
Check those by hand after changing motor data.

## Model and limits

- Linear DC motor model built from the four specs.
- Gearbox efficiency is assumed to be 90% for any ratio above 1.
- No battery sag, wiring resistance or heating. Friction is only what you enter.
- NEO 2.0 uses dyno figures (original NEO test) in both data sets.
- Planetary tooth counts in the animations are illustrative.
- Maximum ratios and load ratings come from REV's chart, which REV may update.
- Practical use defaults are placeholders, not measurements from our robot.
- Results have not been compared with ReCalc or a real mechanism.

## Sources

Motor figures were collected in December 2026.

- [REV NEO 2.0](https://www.revrobotics.com/rev-21-1653/)
- [REV NEO Vortex](https://www.revrobotics.com/rev-21-1652/)
- [REV NEO 550 data sheet](https://www.revrobotics.com/content/docs/REV-21-1651-DS.pdf)
- [REV NEO data sheet](https://www.revrobotics.com/content/docs/REV-21-1650-DS.pdf)
- [REV motor comparison](https://docs.revrobotics.com/brushless/neo/compare)
- [Kraken X60 and X44 (WCP docs)](https://docs.wcproducts.com/welcome/frc-build-system/electronics-and-pneumatics/brushless-motors)
- [ThriftyBot Pulsar 775](https://www.thethriftybot.com/products/pulsar-775)
- [ReCalc motors](https://reca.lc/motors)
- [CTRE motor performance report](https://ctre.download/files/datasheet/Motor%20Performance%20Analysis%20Report.pdf)
- [REV MAXPlanetary load ratings](https://docs.revrobotics.com/ion-build/motion/maxplanetary-system/load-ratings)

## Open items

- [ ] Mentor check of motor figures and calculators
- [ ] Compare the practical use examples with ReCalc
- [ ] Replace placeholder values with measurements from our mechanisms

## AI use

Claude, an AI assistant made by Anthropic, researched and collected the motor data and
information, and drafted this guide and this README. Shockwave mentors chose the topics,
content and material, structure, format, visual style and interactive features, and review
the guide before it is used with students.

Reviewed by: _pending_
