---
title: "Persona 5 UI Design: How Chaos Stays Readable"
slug: "persona-5-ui-design"
date: 2027-01-02T11:05:00+08:00
lastmod: 2027-01-02T11:05:00+08:00
draft: false
author: "Pixel Dango"
description: "How Atlus keeps Persona 5's loud, slanted menus fast to read: strict color restraint, HP/SP exception hues, straight copy inside tilted boxes, and 1,000+ pages of specs."
summary: "Persona 5's UI is often reduced to 'rebellious red and black.' Atlus's 2017 CEDEC+KYUSHU talk shows the quieter rules that keep every screen readable."
tags: ["Game design", "Game art direction"]
categories: ["Game design", "Game history"]
cover: "/img/covers/persona-5-ui-design.webp"
comments: true
primary_keyword: "persona 5 ui design"
primary_question: "How does Persona 5 keep its heavily stylized, slanted UI readable?"
answer: "Art director Masayoshi Sutoh kept Persona 5 almost strictly monochrome plus red so your eye locks onto priority cues, reserving bright cyan and magenta almost solely for HP and SP numbers. Tilted frames carry the attitude while body dialogue stays level, and menus pair brightness shifts with a central white guide line."
series: "game-ui"
series_group: "Stylized HUD & Hierarchy"
series_order: 1
series_note: "Strict color restraint, functional HP/SP exceptions, and paper specs behind the punk menus."
---

Look closely at the cover frame from *Persona 5 Royal*. You are walking down a packed shopping alley hung with cartoon banners, bright shop signs, dark awnings, and warm yellow shop windows.

Yet all four interface pieces floating over that busy street jump right off the screen. The `6/27 MONDAY After School` date sticker is pure black and white, the minimap turns the alley into a crisp black-and-white stencil dotted with bright yellow icons, and the location label sits on a slanted black-and-white banner.

Then one tiny red square breaks the rule: the `IM` chat badge with a `3` bubble tucked right under the `After School` date sticker. Without a glowing arrow or tutorial banner, you immediately know where the unread message is.

Easy praise calls these menus pure punk rebellion that breaks every UX rule. Compare the pixels against Atlus's own 2017 conference talk, and the real trick runs the other way. The UI stays fast to read because it is unusually strict.

## Why did Atlus bet so heavily on UI in the first place?

It started with a business problem, not a stylistic whim.

At **CEDEC+KYUSHU 2017** (held October 28, 2017, in Fukuoka), producer **Kazuhisa Wada** explained that Atlus faced a crunch six years after *Persona 2: Eternal Punishment* (2000). Internally, the feeling was blunt: Atlus games were fun, yet they did not sell well enough.

With a tight budget for *Persona 3*, the team needed to refresh the series' look and pull in casual players without spending heavily on extra game assets. Their solution was to promote UI from a quiet background helper to the lead performer. Strong menus wrapped existing assets cleanly and raised perceived craft at a fraction of the cost.

By the time *Persona 5* showed its first teaser trailer, Wada remembered the reaction right after the 90-second mark: people kept asking what on earth that UI even was. In **September 2019**, art director **Masayoshi Sutoh** (Atlus's first dedicated UI designer) won the **CEDEC Awards 2019 Visual Arts Excellence Award**, becoming the first solo individual rather than a full team to take that category.

## Why are almost all the menus just red, black, and white?

Sutoh told the 2017 conference crowd that color comes first, because players remember a game's color before its layouts. Atlus locks the main color, title logo, and key font together early:

- ***Persona 3*** paired blue with a yellow sub-color tied to the moon phase.
- ***Persona 4*** paired yellow with black and multicolor TV stripes.
- ***Catherine*** went with shocking pink (even forcing spot-color ink runs for print posters).
- ***Persona 5*** aimed for "pop punk" (*pop* for mass appeal, *punk* for pushing back against authority), anchored in vivid red.

**Sutoh deliberately cut sub-colors out of *Persona 5*.** The team even tested extra sub-colors in a discarded prototype, then stripped them back so the red would never fight for attention.

The main exception? **HP and SP.**

![A vertical color palette card titled Persona 5 UI Color Rules showing sampled RGB values from official Persona 5 Royal screenshots: ink black #000000, crimson border #F70000, paper white #FFFFFF, party HP #62FEE9, party SP #FF64FF, map icons #FFEC14, and battle flash #FF5D00](/img/editorial/persona-5-ui-color-rules.webp)
*Sampled directly from the official 1920×1080 Steam captures, not raw developer palette files.*

Drop into battle in the *Riot Gun* shot below and watch that restraint work. Nearly the whole frame's UI sticks to `#000000` ink black, `#FFFFFF` white, and a thin `#F70000` crimson border around the skill banner. Down in the bottom-right corner, only two extra colors interrupt the monochrome silhouettes: **`#62FEE9` cyan-mint** for HP and **`#FF64FF` magenta** for SP.

![Persona 5 Royal battle screenshot showing Arsène under a slanted black-and-red Riot Gun banner with four monochrome party badges displaying cyan HP and magenta SP numbers](/img/editorial/persona-5-ui-riot-gun.webp)
*The spell banner stays strictly black, white, and red. Only HP and SP earn their own permanent colors.*

That same color discipline shows up when you strip away the labels. Look at the zoomed widget panel below: **`HP` and `SP` are printed only once**, on the active character at the left. The other three party badges drop the words completely and let hue plus column position carry the meaning. (In the `Zio` capture further down, those labels move right across to Skull on the far right when it is his turn.)

![Three zoomed crops from official Persona 5 Royal captures: monochrome 6/27 Monday date sticker with a single red IM 3 alert, black-and-white Kichijoji minimap with yellow icons, and four party HP/SP badges labeled only once](/img/editorial/persona-5-ui-widgets-zoom.webp)
*One alert badge steals the date corner, a stencil minimap calms a crowded street, and cyan/magenta replace repeated text labels.*

Even on a busy street map, the yellow `#FFEC14` shop and vending icons only stand out because the roads underneath surrender all color to plain black and white. If you want to test how limited accent colors separate against a stark base on your own sprites, try tweaking hue ramps inside our [Hue Shifter](/hue-shifter/).

*(That restraint borrows the same visual economy as indie ink games: compare how [MSPaint-noir art direction](/posts/mspaint-noir-man-i-just-wanna-live.html/) saves one loud color against flat black-and-white frames.)*

## How do slanted boxes stay easy to read?

Open a classroom scene and put a ruler up against the dialogue box.

![Persona 5 Royal classroom dialogue screen showing Dr. Maruki, the 5/16 Monday morning date sticker, a tilted nameplate with an inverted a, and a straight white dialogue sentence inside a slanted black frame](/img/editorial/persona-5-ui-classroom.webp)
*The outer frame tilts and spikes. The sentence inside sits flat on a solid black slab.*

That split shows up on almost every quiet screen in the game:

- **Wild outline, calm interior.** The white speech border jags out toward Maruki's portrait, and a single letter (`a`) in his nameplate flips white-on-black like a cut-up magazine ransom note. Yet the actual question sits dead-level in clean, high-contrast white type on pure black.
- **Line-of-sight steering.** At CEDEC+KYUSHU 2017, Sutoh noted that human eyes naturally follow straight lines. When players open the main pause menu, a crisp central white line pulls the gaze straight down the screen.
- **Geometry signals depth.** Moving one tier deeper into a menu shifts the layout and camera angle so you feel where you are without staring at breadcrumbs.
- **Dynamic brightness.** Active, high-priority areas brighten up while secondary panels dim back down.

Combat plays the same trick at double speed. When Ryuji's Captain Kidd lands `Zio` in the capture below, the `WEAK` stamp and staggered `104` paper-cutout damage numbers punch across the center, while `#FF5D00` orange shards flash around the frame edges. Even amid that energy, the top-left spell banner (`Zio`) stays locked to the exact same red-trimmed parallelogram as `Riot Gun`, and Morgana's callout stays crisp white text on a flat black wedge. The enemy health marker shrinks down to a red-rimmed heart filled with a bright cyan-mint sliver.

![Persona 5 Royal combat screenshot showing a Zio lightning hit triggering a red WEAK banner, staggered white-and-black 104 damage numbers, a red-rimmed heart health icon, and orange battle flash shapes](/img/editorial/persona-5-ui-weak-hit.webp)
*Even mid-flash, your eyes already know where to find the spell name (top-left) and party health (bottom-right).*

And during finisher splash art like Violet's All-Out Attack (`Beauty is Devotio...`), the pink backdrop and teal outfit pick up visible comic halftone dots. That flat print grain keeps bold shapes tactile without softening any edges with blurry gradients.

![Persona 5 Royal All-Out Attack finisher featuring Violet in a pink-and-crimson rose and stained-glass border with visible halftone dot patterns in the pink background and teal outfit](/img/editorial/persona-5-ui-halftone-finisher.webp)
*Flat comic halftone dots inside the pink backdrop and teal fabric (the final "n" of "Devotion" is clipped behind her hair in this frame).*

## What work sits behind the flash?

It is easy to assume *Persona 5*'s menus were cooked up inside a glossy motion-graphics suite. Sutoh surprised the 2017 audience by saying his core toolkit had barely changed in 18 years at Atlus: **Photoshop, Illustrator, and After Effects**.

The heavy lifting happened in production discipline:

- **3D-to-2D pose matching.** A menu starts as a Photoshop layout. A motion designer poses the 3D character (like Joker's famous menu pose shielding himself from paparazzi cameras), and a custom internal tool places it in the scene. Only after the 3D motion is locked does the team draw the final 2D key illustration to match the end pose without a visible jump.
- **Over 1,000 pages of paper specs.** Separate dedicated programmers handled battle UI, scenario UI, and other sections. Designers handed them paper coordinate sheets, then sat right beside them tuning transitions **one dot and one frame at a time**, sometimes waving their hands and describing timing with sound effects like *"sharara~n."* Sutoh admitted paper specs sounded old-fashioned, yet argued that leaving room for programmers to pitch ideas kept the menus from reflecting only one designer's habits.
- **Tetris-packed textures and vector paths.** To keep memory light across two console generations (**PS3 and PS4**), UI sheets were packed tightly like *Tetris*, while scalable vector path data stopped angled shapes from turning blurry across resolutions. Atlus even hired part-time staff just to help trace that mountain of vector paths.

That unglamorous groundwork is why *Persona 5*'s menus stay snappy even after 80 hours. Flash gets the screenshot shared on social media; flat text grids, locked anchor corners, and tiny memory budgets are what keep players from getting tired of them.

Next time you pause on a busy *Persona 5 Royal* screen, watch the `Maruki` nameplate. Only one letter, the `a`, flips white-on-black inside a tiny cutout box, just enough to steal a glance before the straight sentence takes over.

---

> **Release notes:** Original *Persona 5* launched on PS3 and PS4 in Japan on **September 15, 2016**, and worldwide on **April 4, 2017**. The expanded *Persona 5 Royal* launched on PS4 in Japan on **October 31, 2019**, worldwide on **March 31, 2020**, and arrived on **Steam on October 20, 2022 (US) / October 21, 2022 (UTC)** at a regular US MSRP of **$59.99** (developed by ATLUS, published by SEGA). All gameplay captures above are from the official *Persona 5 Royal* Steam store page.

*(Browse the full [How Games Turn Menus Into Part of the World](/series/game-ui/) series, including how [Hypnospace Outlaw used corporate zones to untangle a fake 1999 web](/posts/why-hypnospace-outlaw-needed-zones.html/) and why [The Roottrees Are Dead rebuilt its jam-era search box](/posts/why-roottrees-search-was-simple.html/).)*

## Sources & image credits

- **CEDEC+KYUSHU 2017 official session listing** — *“ペルソナシリーズにおけるUIクリエイティブの手法 ～ペルソナ５のUI事例～”*, Kazuhisa Wada & Masayoshi Sutoh, Atlus (Oct 28, 2017, Kyushu Sangyo University): [cedec-kyushu.jp/2017/session/16.html](https://cedec-kyushu.jp/2017/session/16.html)
- **Famitsu primary conference report** (Nov 13, 2017, JST) covering the budget crisis origin, main/sub-color rules, white line-of-sight guide, 3D-to-2D workflow, 1,000+ paper spec sheets, Tetris-packed atlases, and PS3/PS4 vector paths: [famitsu.com/news/201711/13145540.html](https://www.famitsu.com/news/201711/13145540.html)
- **CEDEC AWARDS 2019 official winners page** — Visual Arts Excellence Award (*最優秀賞*), Masayoshi Sutoh (Atlus): [cedec.cesa.or.jp/2019/event/awards/prize.html](https://cedec.cesa.or.jp/2019/event/awards/prize.html)
- **IGN Japan report on CEDEC AWARDS 2019** (Sep 27, 2019) noting Sutoh as the first solo individual winner in Visual Arts and the Sep 4–6, 2019 event dates: [jp.ign.com/cedec-2019/38813/cedec-award-2019](https://jp.ign.com/cedec-2019/38813/cedec-award-2019)
- **Official *Persona 5 Royal* Steam store page** (release date, base MSRP, and source of all 1920×1080 store screenshots): [store.steampowered.com/app/1687950/Persona_5_Royal/](https://store.steampowered.com/app/1687950/Persona_5_Royal/)
- **Release date cross-reference** (*Persona 5* 2016/2017 & *Royal* 2019/2020/2022): [en.wikipedia.org/wiki/Persona_5](https://en.wikipedia.org/wiki/Persona_5)

**Image credits & licensing:** Gameplay screenshots and cropped UI panels (`persona-5-ui-design.webp`, `persona-5-ui-classroom.webp`, `persona-5-ui-riot-gun.webp`, `persona-5-ui-weak-hit.webp`, `persona-5-ui-halftone-finisher.webp`, and the captures embedded in `persona-5-ui-widgets-zoom.webp`) are official promotional captures of *Persona 5 Royal* (`© ATLUS. © SEGA.`), used solely for editorial commentary and visual analysis. **Third-party screenshots and derived captures are excluded from this site's CC license.** The sampled color card (`persona-5-ui-color-rules.webp`) was compiled by Pixel Dango directly from pixel RGB values in those captures and does not represent raw developer palette files.
