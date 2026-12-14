---
title: "Why I Finally Built a Pixel Dango for Pixel Dango"
slug: "why-i-built-pixel-dango"
date: 2026-12-08T19:50:00+08:00
lastmod: 2026-12-08T19:50:00+08:00
draft: false
author: "Pixel Dango"
description: "How Pixel Dango's 32×32 and 16×16 pixel dango maker and 8-bit stacking game came together: fighting for dots at 16px, a 24-bit seed budget, and the iframe bugs that nearly broke the page."
summary: "Running pixeldango.com without a single pixel dango on it felt absurd—so I built a 32×32 & 16×16 maker with a 24-bit seed, a crisp SVG exporter, and a stacking game."
tags: ["Build log", "Indie development", "Hugo"]
categories: ["Pixel art", "Site building"]
cover: "/img/covers/why-i-built-pixel-dango.svg"
comments: true
primary_keyword: "Pixel Dango Maker"
primary_question: "How does Pixel Dango Maker pack a full pixel dango sprite into a 5-character seed without a backend?"
answer: "Pixel Dango Maker encodes canvas resolution (16×16 or 32×32), three dango flavors, expression, skewer style, a 3-bit toppings mask, and background into 24 bits—formatted as five characters from an unambiguous 32-symbol alphabet so any skewer can be shared in a URL with zero database."
---

For the first month of running this site, there was a quiet joke hiding in plain sight: I owned **pixeldango.com**, wrote fifty articles about game art direction and visual novels, and did not have a single pixel dango anywhere on the domain.

Then one afternoon I Googled `"pixel dango"` out of curiosity. The entire first page was full of tiny pink-white-and-green mochi skewers—pixel-art grids, icon references, sticker sheets, Divoom screen guides—on every site *except* mine.

That mild embarrassment is how the [Pixel Dango Maker](/pixel-dango/) started.

## Fighting for every dot at 16×16 (and flipping the default five minutes before launch)

When I started writing `palettes.js`, I assumed `16×16` would be the main event. Sixteen pixels is the honest size of a classic game icon.

It took about ten minutes to realize how unforgiving a 16-pixel grid gets when you have to stack three round dumplings *and* give the middle one a face. At `16×16`, each ball has a radius of just 2.5 pixels. You cannot "scale down" a smile at that size; you have to amputate it. Two dots for eyes, two dots for a mouth, and a single pixel of blush that immediately threatens to swallow the whole cheek. Move one pixel a single square too high and the dango stops looking sleepy and starts looking suspicious.

![Side-by-side comparison of the same Hanami dango rendered on a 16x16 pixel grid versus a 32x32 pixel grid](/img/editorial/pixel-dango-16-vs-32.svg)
*Left: 16×16 with a 2.5px ball radius where every dot is a negotiation. Right: 32×32, which looked so much livelier that I flipped it to the default five minutes before shipping.*

I got `16×16` reading cleanly, then built `32×32` beside it. The second both sat on screen together, `16×16` looked like a thumbnail next to an illustration. Five minutes before shipping, I flipped the default to `32×32` and left `16×16` one click away for anyone who genuinely needs a tiny RPG inventory sprite.

Even then, pixel art punishes a single forgotten browser flag. Leave canvas smoothing on for one line and a crisp `32×32` dango exported at `512×512` turns into Vaseline soup. Turning off `imageSmoothingEnabled` kept the PNG edges razor-sharp, and for the SVG exporter I wrote a quick row scanner that merges neighboring pixels of the same color into single horizontal `<rect>` strips—so a skewer exports as clean vector math instead of 1,024 lazy little boxes.

## The 24-bit budget that decided what got cut

I did not want a database, user accounts, or a backend bill just to let someone share a dumpling. So every generated dango is packed into **24 bits**—five characters from a 32-symbol alphabet with `0`, `O`, `1`, and `I` stripped out so nobody misreads a code off a screenshot.

At first, 24 bits sounded generous. Then I started assigning them. Twelve bits went straight to the three flavors (four bits per ball across twelve palettes). One bit went to `16×16` vs `32×32`, three to the expression, three to the background. By the time I reached the skewers and toppings, I had **five bits left**: two bits for the stick—which hard-capped me at four skewer styles—and a three-bit mask for sakura petals, a bow, and steam. Want a fourth toggleable topping like a tiny leaf or sprinkles? That spills into a sixth character. The five-letter URL ([`?seed=BBBJC`](/pixel-dango/?seed=BBBJC)) literally drew the line on where the feature list stopped.

And those five characters deliberately ignore any pixel you paint by hand on the canvas. Clicking a dot edits the live grid, not the recipe—so the seed stays a five-letter starting point you can drop in a chat, while the PNG or SVG export captures whatever tiny tweak you spent two minutes agonizing over.

## What actually broke on the way to shipping

Building the pixel editor was the smooth part. Putting it inside a real Hugo blog without breaking the rest of the site was where things went sideways.

The first time I embedded a standalone tool inside this site's layout (during [the pure-code anime generator build](/posts/building-a-pure-code-anime-character-generator.html/)), I left `min-height: 100%` on the inner page while the parent window added `16px` of breathing room whenever the iframe reported its height. Every resize made the iframe 16 pixels taller, which fired another resize event, which added another 16 pixels—until the bottom of the page stretched into an infinite white void you could scroll down forever. On Pixel Dango, I locked embedded mode to `height: auto`, measured the footer's exact bottom edge, and stopped listening to height-only resizes.

Then, right when I thought it was ready to push, the site's own pre-deploy audit script (`check_site.py`) failed the build on the spot with three red errors: the standalone tool HTML was missing a self-referencing canonical tag, an `og:url`, and matching social descriptions. It was a good reminder that a cute toy page still lives on a real domain with real rules.

## One last excuse to stay on the page

Once the pixel-ball renderer was working, it felt almost wasteful to leave those dumplings sitting still, so I added a second tab—*Dango Stack*—using the exact same ball sprites and a few lines of raw WebAudio square and sawtooth waves instead of shipping audio files. I also quietly biased the falling drops toward whichever flavor your current order needs next. Pure randomness feels cruel in a 30-second arcade game; a slight thumb on the scale makes a lost combo feel like *your* fault instead of the RNG's.

Next time someone Googles `"pixel dango"`, the domain with the name finally has a real skewer waiting for them—not a detour to someone else's sticker sheet.
