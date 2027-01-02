---
title: "Eastward Art Style: Hand-Drawn Pixels Wrapped in Warm 3D Light"
slug: "eastward-art-style"
date: 2026-12-26T17:04:00+08:00
lastmod: 2026-12-26T17:12:00+08:00
draft: false
author: "Pixel Dango"
description: "How Pixpil and lead artist Hong Moran turned dense, 90s-anime-inspired 2D pixel art into a warm, living world inside their custom Gii engine using soft 3D lighting, twilight palettes, and lived-in street clutter."
summary: "Walk down the subway stairs in Eastward and your eyes don't know where to stop—tangled power lines, dusty AC units, glowing fish-market awnings, and sunlight spilling softly over tiny pixels. Here is how a small Shanghai team made hand-drawn 2D feel warm enough to step inside."
tags: ["Pixel art", "Game art direction", "Indie development"]
categories: ["Game history", "Pixel art"]
cover: "/img/covers/eastward-art-style.webp"
comments: true
primary_keyword: "eastward art style"
primary_question: "What makes Eastward's pixel art look so warm and three-dimensional?"
answer: "Eastward starts with dense, hand-drawn 2D pixel art by lead artist Hong Moran, then splits each object into structural layers (such as separating rooftops from walls), rebuilds those parts inside a 3D environment in Pixpil's custom Gii engine, and uses hand-painted bump maps so real-time 3D light falls accurately across every surface."
series: "pixel-rendering"
series_group: "Hybrid 2D/3D Pipelines"
series_order: 2
series_note: "Hand-drawn 2D art split into 3D layers with painted bump maps inside Pixpil's Gii engine."
---

Step onto the subway stairs in *Eastward*, and it feels like walking straight into a crowded Saturday afternoon nobody bothered to tidy up for the camera. AC units hang crooked off stacked brick walls. Power lines tangle above the chain-link fence. A guy in a tired suit waits beside a peeling `SUBWAY` sign while a bright neon signboard leans over the stairwell.

Then night falls around the camper park, someone flicks on a string of makeshift amber bulbs, and the whole scene suddenly glows like a memory.

*Eastward* launched on September 16, 2021, after starting back in 2015 as a three-person team in Shanghai called **Pixpil**—producer and programmer **Tommo Zhou**, designer **Feng Ye**, and lead pixel artist **Hong Moran** (with Chucklefish joining as publisher in 2018 alongside XD). As Tommo Zhou recalled in a [Nintendo developer interview](https://www.nintendo.com/us/whatsnew/how-the-developers-began-making-then-remaking-eastward/), Moran was deeply drawn to the aesthetic of "urban decay" and had already been sketching weird monsters in crowded spaces echoing Hong Kong's **Kowloon Walled City**. Paired with nods to 90s Japanese animation, *Mother 3*, Studio Ghibli, and *Tekkonkinkreet*, the whole game grew directly out of those hand-drawn pixel worlds.

![John and Sam standing on the stairs beside New Dam City's cluttered subway entrance in Eastward](/img/editorial/eastward-shot-1.webp)
*Stacked roofs, tangled wires, peeling posters, and rusty fences—every corner feels lived in rather than stamped from a tile kit.*

## The third door between pixel art and 3D

If you've been reading along this week, *Eastward* completes a fun little trio of indie art tricks.

[*A Short Hike*](/posts/a-short-hike-art-style.html/) keeps a full 3D island running live and shrinks it through a tiny low-res camera so edges snap into DS-style pixels. [*Dead Cells*](/posts/dead-cells-art-style.html/) goes the opposite way—animating 3D rigs offline, baking them into flat 2D sprite sheets, and sneaking normal maps underneath so torches catch every shoulder.

*Eastward* takes a third door—and it's way more painstaking than just slapping a soft glow on top of a flat PNG. In a [*Game Developer* feature](https://www.gamedeveloper.com/art/eastward-s-creators-share-insights-on-making-pixel-art-adventures), Moran explained that **every single pixel asset gets taken apart by its natural structure first**—separating a building's rooftop from its wall into separate layers. From there, the team rebuilds those pieces inside a **3D environment** inside their custom in-house engine, **Gii** (which Tommo Zhou described in Pixpil's [IGF interview](https://www.gamedeveloper.com/business/road-to-the-igf-pixpil-s-i-eastward-i-) as a Unity-like workspace for scene design and asset management).

Then comes the secret sauce: **each rebuilt piece gets a hand-painted bump map**, one by one, so 3D lamps and sunlight actually know which side is a flat wall, which edge juts forward, and where the shadows should wrap.

![Zoomed view of Eastward's glowing amber streetlamp beside John and Sam compared with A Short Hike and Dead Cells](/img/editorial/eastward-lighting-zoom.webp)
*Zoom in on John and Sam by the streetlamp: crisp, hand-placed pixels underneath, guided by rebuilt 3D layers and hand-painted bump maps so the amber glow wraps naturally.*

Think of it less like pasting stickers onto a screen and more like cutting a paper-art diorama into real roofs, walls, and awnings, carving tiny ridges into them, and then flicking on warm desk lamps inside the box. The **pixels themselves stay razor-sharp** (the same nearest-neighbor crispness you see when scaling sprites cleanly in our [Pixel Resizer](/pixel-resizer/)), while the sunlight, shadows, and soft **bloom**—that gentle halo bleeding around bright bulbs—behave smoothly like a modern 3D film.

## Soft sunlight beats crisp black lines

Look at the forest clearing below. On a traditional retro RPG, every tree trunk, rock, and grass tuft would fight for attention at the exact same brightness.

Here, dappled afternoon sunlight cuts diagonally right across the dirt path, warming the moss and pine needles underneath while the towering redwood trunks quietly sink back into cooler teal shade. You don't need a heavy compass arrow to know where to walk—your eyes naturally follow the sunlit patch straight down the trail.

![Dappled sunlight sweeping diagonally across a mossy pine forest clearing in Eastward](/img/editorial/eastward-shot-2.webp)
*Warm shafts of sunlight carve a readable path right through a dense hand-drawn forest.*

That same theater-lighting trick keeps *Eastward*'s interiors cozy instead of cramped. Step onto a retro TV studio stage, and the whole room drops into deep plum darkness—except for one warm circle of spotlight hitting the grinning ape mascot, the pink glow of a tiny CRT screen, and cool blue light humming off a camera lens.

![A retro TV studio stage bathed in deep plum darkness with one bright spotlight on the mascot](/img/editorial/eastward-shot-3.webp)
*Deep plum shadows push the back wall away so one round spotlight turns a busy stage into an instant centerpiece.*

## Nobody told the shadows they had to be gray

One quick way to make pixel art feel muddy is sliding colors straight down toward black for shadows. *Eastward* almost never lets a shadow turn dead gray.

![Sampled color palettes from Eastward's New Dam City subway, twilight camper park, and TV studio stage](/img/editorial/eastward-biome-palettes.webp)
*Colors sampled directly from gameplay screenshots (not original asset palettes)—dusty olive daylight, amber-and-indigo twilight, and deep plum stage shadows.*

Even in broad daylight around New Dam City's subway and fish market, concrete settles into dusty slate-teal (`#474D50`) and warm olive stone (`#817E66`). Once evening arrives at the camper park, the shadow side of the cliff drops straight into rich indigo-violet (`#252042`) right next to glowing amber streetlamps (`#CCA161`). That gentle warm-light-versus-cool-shadow push is the exact same [hue shifting](/hue-shifter/) habit that separates sunlit 2D art from flat plastic colors.

And look closely at the characters themselves in the twilight zoom above or the crowded street market below. Rather than wrapping John, Sam, and every vendor in harsh pitch-black borders, the line work uses softer **colored outlines**—dark warm browns and dusty blues that blend gently into warm lamp light while still separating silhouettes cleanly from sandy paths. (If you want to feel how dramatically softer borders change a sprite's mood compared to pure black ones, flip between Black, Colored, and Selective outlines in our [Pixel Art Outlines tool](/pixel-outline/).)

![New Dam City street market with a dragon gate, colorful cloth awnings, and crisp dialogue bubble](/img/editorial/eastward-shot-4.webp)
*Even in a packed fish market full of crates and awnings, muted ground tones and soft colored outlines keep John, Sam, and every shopkeeper easy to spot.*

## When the mood flips from cozy town to ruin crawl

Warm sunlit towns are half the charm—the other half is how sharply that lighting engine flips the mood the moment you drop underground.

In the puzzle room below, every trace of dusty daylight vanishes. Chasms sink into cold midnight navy, golden flame pillars spill warm pools across weathered stone tiles, and bright yellow laser spikes hum straight through the gloom. Because the base pixel textures stay grounded and slightly muted, those glowing cyan gates and Sam's crackling pale aura feel genuinely bright instead of washing the whole screen out.

![Underground ruin puzzle room lit by golden flame pillars, bright yellow spikes, and Sam's pale blue aura](/img/editorial/eastward-shot-6.webp)
*Drop the ambient room down to cool navy, and suddenly two golden pillars and a handful of pale energy sparks light up the whole dungeon.*

![Warm amber camper-park lamppost illuminating John and Sam against deep indigo cliff shadows](/img/editorial/eastward-shot-5.webp)
*Back outside after dark: one makeshift lamp turns a rusty trailer park into a place you actually want to linger.*

---

If you love drawing crisp 2D pixels by hand but always wished your towns felt warmer, *Eastward* is the cleanest proof that you don't have to sacrifice hand-crafted charm to invite 3D lighting onto the canvas. Split your roofs from your walls, give the light a surface to hit with a bump map, nudge shadows toward dusty teal or indigo—and then drop one warm amber lamp right next to a weathered camper van and watch the whole street wake up.

*Gameplay screenshots via [Eastward's official media kit](https://eastwardgame.com/media/) and Steam store page. Developer quotes from [Game Developer](https://www.gamedeveloper.com/art/eastward-s-creators-share-insights-on-making-pixel-art-adventures), Pixpil's [IGF interview](https://www.gamedeveloper.com/business/road-to-the-igf-pixpil-s-i-eastward-i-), and [Nintendo's developer spotlight](https://www.nintendo.com/us/whatsnew/how-the-developers-began-making-then-remaking-eastward/).*
