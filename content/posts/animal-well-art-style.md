---
title: "Animal Well Art Style: Why 320×180 Looks So Alive"
slug: "animal-well-art-style"
date: 2026-12-27T14:55:00+08:00
lastmod: 2026-12-27T15:08:00+08:00
draft: false
author: "Pixel Dango"
description: "How Animal Well turns a tiny 320×180 internal canvas into glowing, humid caverns—using a custom C++ engine, a rim light shader, hand-drawn background normal maps, full-screen fluid smoke, and subtle CRT scanlines."
summary: "Drop into Animal Well and the whole screen looks like a glowing old TV trapped at the bottom of a humid cave. The Steam store page lists just 35 MB of storage—yet its custom C++ engine packs rim lighting, hand-drawn normal maps, and swirling fluid mist onto a tiny 320×180 grid."
tags: ["Pixel art", "Game art direction", "Indie development"]
categories: ["Game history", "Pixel art"]
cover: "/img/covers/animal-well-art-style.webp"
comments: true
primary_keyword: "animal well art style"
primary_question: "How does Animal Well make such low-resolution pixel art look so glowing and atmospheric?"
answer: "Animal Well renders at a native 320×180 resolution inside solo developer Billy Basso's custom C++ engine (3840×2160 contains 144× as many pixels). That low pixel budget supports a crucial rim light shader, hand-drawn background normal maps, a full-screen Navier-Stokes fluid simulation for swirling smoke and mist, rippled water reflections, and subtle CRT scanlines over dark cavern palettes."
series: "pixel-rendering"
series_group: "Low-Res & Pixel Lighting"
series_order: 3
series_note: "320×180 canvas, rim lighting, hand-drawn normal maps, and live fluid smoke."
---

Walk into a quiet room in *Animal Well*, and nothing quite looks dead or flat. Two blue cranes stand ankle-deep beside glowing purple lotuses while their reflections shiver across ink-black water. One screen later, a grinning ghost dog bursts right out of a cat statue, dragging a ribbon of hazy violet smoke behind it across tiny pixel bricks.

Then you check the Steam install requirement and do a double take: **35 MB of storage**.

*Animal Well* launched on May 9, 2024 (published by Bigmode), built over seven years by solo developer **Billy Basso** on his own custom C++ engine. Compared to our last three stops—[*A Short Hike*](/posts/a-short-hike-art-style.html/)'s low-res 3D island, [*Dead Cells*](/posts/dead-cells-art-style.html/)' offline 3D sprite rigs, and [*Eastward*](/posts/eastward-art-style.html/)'s split-layer bump-mapped towns—*Animal Well* hides an almost cheeky technical trick right inside its retro shell.

![Two blue herons standing beside glowing purple lotus flowers above shimmering cavern water in Animal Well](/img/editorial/animal-well-shot-3.webp)
*Even a quiet water room buzzes with tiny motion—rippled reflections, drifting specks, and delicate horizontal scanlines framing the dark cavern.*

## A tiny canvas leaves room for wild lighting

Usually, developers chase sharper monitors by throwing bigger textures at the screen. Basso went in the opposite direction.

*Animal Well* renders natively at **320×180 pixels**—a neat 16:9 widescreen grid small enough to scale cleanly onto modern screens without uneven stretching (the same nearest-neighbor logic behind our [Pixel Resizer](/pixel-resizer/)). Because a 3840×2160 (4K) frame contains **144× as many pixels** as 320×180, Basso noted in *Game Developer* that staying tiny gave him vastly more room per pixel for atmosphere and exotic rendering tricks. (That 144× figure is the pixel-count ratio rather than a benchmarked 144× GPU speedup, yet it captures why low-res art frees up so much creative headroom.)

The real turning point for *Animal Well*'s look arrived once Basso added a **rim light shader**. In his *Game Developer* interview, he described how suddenly *"everything was now kind of in shadow, but the edges were highlighted, and your character sprite in the bushes got blended in with the foreground."*

He pushed the idea even further onto the walls behind you. Writing on the PlayStation Blog, Basso explained that he **hand-draws normal maps right alongside the regular background pixel art**—so whenever a lantern swings or a glowing creature drifts past a stone ledge, different edges brighten or fall into shade depending on where the light is coming from. It gives flat 2D rooms a quiet, tactile volume you rarely see in retro platformers.

![Nearest-neighbor zoom of Animal Well's ghost dog and swirling fluid smoke above three bold breakdown bars](/img/editorial/animal-well-scanline-fluid-zoom.webp)
*Zoom in on the ghost dog: crisp stepped pixel edges underneath, swirling translucent smoke and fine horizontal scanlines softening the dark behind it.*

## Smoke that actually remembers where you walked

In most 2D platformers, fog is just a transparent PNG drifting politely sideways on a loop. Walk straight through it, and nothing reacts.

Inside Basso's home-brewed C++ engine, a live, full-screen **Navier-Stokes fluid simulation** runs constantly on its own layer. Think of it like stirring a drop of watercolor dye inside a shallow dark tray of water. Whenever firecrackers pop, lanterns swing, or a giant spectral face rushes across the chamber, sprites inject color and push directly into that invisible fluid grid.

Look closely at the blue-violet haze swirling behind the glowing face below. It doesn't scroll rigidly like a sticker—it curls, stretches, and lingers between the wet hanging vines before fading back into the dark.

![Swirling blue-violet fluid mist curling around a cavern shrine above fireflies and dripping vines in Animal Well](/img/editorial/animal-well-shot-2.webp)
*Fireflies, dripping neon vines, and a billowing cloud of real-time fluid mist all layered inside a pitch-black cave.*

## Soft scanlines turn empty black into velvet

Black pixels on a bright modern OLED or LCD monitor usually look harsh and sterile, like dead space waiting to be filled. *Animal Well* gets away with leaving half the screen pitch dark because it dresses those voids with subtle **CRT scanlines** and gentle bleeding light.

Those faint horizontal stripes—borrowed from old living-room tube TVs—give every stone column, lotus petal, and glowing lantern a soft, analog grain. Stare at the animal statue hall below for a couple of seconds and it stops feeling like flat digital blocks on a spreadsheet; it feels like peering into a forgotten museum through dusty glass. (Compare that mood with [*Return of the Obra Dinn*](/posts/return-of-the-obra-dinn-art-style.html/), where hard 1-bit dither grids stay crisp and print-like instead of hazy and nocturnal.)

![Four surreal blue animal statues lit by tiny hanging white lanterns inside a dark hall in Animal Well](/img/editorial/animal-well-shot-5.webp)
*Four blue statues, five tiny hanging bulbs, and subtle scanline grain turning deep navy darkness into quiet atmosphere.*

## Pitch-dark rooms, surgical bursts of neon

Because almost every room starts from deep black, indigo, or midnight navy, color works like a flashlight instead of wallpaper.

![Sampled dark base tones and bright accent swatches from Animal Well's Ghost Dog, Peacock Egg, and Capybara Shrine rooms](/img/editorial/animal-well-biome-palettes.webp)
*Dark bases and bright accents sampled from gameplay screenshots (not original raw palettes)—notice how tiny glowing hues carry entire rooms.*

Across the Ghost Dog cavern, the Peacock Egg Chamber, and the Capybara Shrine, background walls stay crushed down into near-black (`#080808`, `#080818`, `#081828`) and dark plum/indigo (`#180828`, `#181828`). That restraint makes even modest pockets of color feel electric:
* Warm sandy fur (`#D8A888`) and steel blue (`#486898`) make the lunging ghost dog jump straight out of violet smoke (`#382878`).
* In the egg chamber below, deep plum pillars (`#483888`) and dusty rose lighting (`#784868`) frame rows of glowing eggs without turning into eye-searing rainbow soup.
* Inside the heart-shaped capybara cavern, seafoam jade frog statues (`#58B888`) and muted berry moss (`#884868`) give the quiet resting spot a warm, humid glow—using the same cool-shade-against-warm-light push behind [hue shifting](/hue-shifter/).

![The Peacock Egg Chamber in Animal Well lit with glowing pink, plum, and emerald columns above wooden shelves of eggs](/img/editorial/animal-well-shot-4.webp)
*The peacock egg room lets plum shadows carry most of the weight so warm highlights and colored eggs glow like tiny stained-glass lanterns.*

![Two capybaras resting inside a heart-shaped cavern framed by emerald vines and glowing jade frog statues in Animal Well](/img/editorial/animal-well-shot-6.webp)
*Turn the chaos down for one room: warm earthy fur, glowing jade frogs, and pitch-black outer edges turn a simple resting ledge into a miniature sanctuary.*

![The floating cat head pedestal and lunging ghost dog above dark mirror water in Animal Well](/img/editorial/animal-well-shot-1.webp)
*When danger shows up, pitch-black silhouettes, bright eyes, and swirling smoke tell the whole story without a single UI arrow.*

---

If you're tempted to stretch your indie game's resolution higher just to make it look "modern," *Animal Well* is a pretty fun reminder of the opposite trade. Keep the canvas tiny, keep the darkness calm, and spend your extra headroom making the smoke curl, the water ripple, and one small frog statue glow softly across a quiet cave.

## Sources & image credits

* [Game Developer — The surreal pixel art and animation of *Animal Well*](https://www.gamedeveloper.com/art/creature-feature-the-surreal-pixel-art-and-animation-of-animal-well)
* [Game Developer — Why *Animal Well*'s home-brewed engine was key to its success](https://www.gamedeveloper.com/design/why-animal-well-s-home-brewed-engine-was-key-to-its-success)
* [PlayStation Blog — How *Animal Well* elevates 2D pixel-art platforming](https://blog.playstation.com/2022/07/20/how-animal-well-taps-into-ps5-hardware-to-elevate-2d-pixel-art-platforming/)
* [Steam store page — *ANIMAL WELL* (system storage requirement listed at 35 MB)](https://store.steampowered.com/app/813230/ANIMAL_WELL/)
* [Official *Animal Well* press kit](https://www.animalwell.net/press/build/Animal%20Well/)

*Official gameplay screenshots are courtesy of the game's Steam page and official press kit. They remain the property of their respective rights holders and are not covered by this site's CC license.*
