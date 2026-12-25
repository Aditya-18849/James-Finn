# Mobile QA report

**Site:** James Finn coaching demo, production build
**Date:** 25 December 2026
**Result:** All 138 mobile checks pass after fixes. Five problems were found and fixed. Not yet tested on a real phone or in Safari.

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
| Layout, text size, tap areas, form fields, images, zoom, errors | 320x568, 360x740, 375x667, 390x844, 430x932, 844x390, 768x1024 | 63 | 63 |
| Gallery fit, page width during motion, swipe and tap | 7 sizes, phone to laptop | 13 | 13 |
| Photo comparison by touch, full screen, rotating the phone | 390x844, 844x390 | 20 | 20 |
| BMI calculator | 390x844 | 18 | 18 |
| Quiz, including refresh part way through | 390x844 | 13 | 13 |
| Enquiry form | 390x844 | 11 | 11 |
| **Total** | | **138** | **138** |

The automated accessibility audit (axe, WCAG 2.2 AA) found no violations on the home page at phone size. The desktop suites were rerun after the fixes: 90 of 90 passed.

## Speed on a simulated mid-range phone

4x slower processor, fast 4G. Two runs on a quiet computer.

| Measure | Result |
|---|---|
| Main content visible | 1.3 s |
| 3D scene ready | 5.5 to 5.6 s (the page is usable before this) |
| Layout shift | 0.02 (under 0.1 is good) |
| Scrolling | 71 to 72 frames per second, with occasional slower frames |
| First load | 593 KB |
| All eight demo photos | About 130 KB in total, loaded as you scroll |

An earlier run while the computer was busy was about twice as slow, with scrolling at 21 frames per second. A slow or busy phone may feel closer to that.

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
