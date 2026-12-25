# Mobile QA report

**Site:** James Finn coaching demo, production build
**Date:** 25 December 2026
**Result:** All 147 mobile checks pass on the redesigned site (light theme, full-screen photo of James). The five problems below were found and fixed in the first version and still pass. Not yet tested on a real phone or in Safari.

![Phone: home, transformations, quiz and coaching](phone.jpg)
![Phone held sideways: home and transformations](landscape.jpg)

## Problems found and fixed

| # | Severity | Problem | Fix |
|---|---|---|---|
| 1 | High | Each new quiz question slid in from beyond the screen edge. The phone briefly treated the page as 430px wide instead of 390px, so the view could shift and a tap could miss its button. | The page can no longer grow wider than the screen |
| 2 | High | With the phone sideways, the transformations gallery was taller than the screen. Its heading and the demo notes were cut off. Small laptops were slightly affected too. | Short screens get a two-column layout, and the heading scales with screen height |
| 3 | Medium | With the phone sideways, the main button was below the first screen. | Smaller headline and tighter spacing in landscape |
| 4 | Medium | The logo, footer links and legal links were 36 to 40px tall, which is easy to miss with a thumb. | All are now at least 44px |
| 5 | Low | Scrolling past a comparison photo knocked its divider sideways. | The divider moves only on a sideways drag or a tap |

The full-screen photo view was also changed before testing, so it shows the whole photo on a tall phone instead of cropping people out.

## What was checked

| Area | Screens | Checks | Passed |
|---|---|---|---|
| Layout, text size, tap areas, form fields, images, zoom, errors | 320x568, 360x640, 360x740, 375x667, 390x844, 430x932, 844x390, 768x1024 | 72 | 72 |
| Gallery fit, page width during motion, swipe and tap | 7 sizes, phone to laptop | 13 | 13 |
| Photo comparison by touch, full screen, rotating the phone | 390x844, 844x390 | 20 | 20 |
| BMI calculator | 390x844 | 18 | 18 |
| Quiz, including refresh part way through | 390x844 | 13 | 13 |
| Enquiry form | 390x844 | 11 | 11 |
| **Total** | | **147** | **147** |

The automated accessibility audit (axe, WCAG 2.2 AA) found no violations on the home page at phone size. Text over the hero photo was measured separately: the lowest contrast on eight screen sizes was 4.9 to 1 (4.5 is the minimum). All 100 desktop checks passed on the redesign.

## Speed on a simulated mid-range phone

4x slower processor, fast 4G. Two runs on a quiet computer.

| Measure | Result |
|---|---|
| Main content visible | 1.0 to 1.2 s |
| 3D scene ready | 3.3 to 3.5 s (the page is usable before this) |
| Layout shift | 0.03 (under 0.1 is good) |
| Scrolling | 143 frames per second on a 144 Hz screen |
| First load | 620 KB |

In the first version, a run on a busy computer was about twice as slow. A slow or busy phone may feel closer to that.

## Not tested

- Real phones. Everything ran in Microsoft Edge with phone screens and touch simulated.
- Safari on iPhone and Firefox.
- WhatsApp and Instagram opening on a phone. The links were checked, but nothing was opened or sent.
- Screen readers by ear (VoiceOver, TalkBack).

## Try on a real iPhone and Android phone before launch

1. Complete the quiz and check nothing jumps sideways.
2. Drag each photo comparison, then scroll past it.
3. Open a photo full screen and turn the phone.
4. Fill in the enquiry form and check WhatsApp opens with the message ready.
5. Scroll from top to bottom and check the 3D stays smooth.
