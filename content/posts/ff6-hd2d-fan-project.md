---
title: "Final Fantasy VI HD-2D: 8 Years to Rebuild a SNES Classic"
slug: "ff6-hd2d-fan-project"
date: 2026-12-29T11:04:00+08:00
lastmod: 2026-12-29T11:21:00+08:00
draft: false
author: "Pixel Dango"
description: "Released December 26, 2026 after eight years of work, saieno's unofficial Final Fantasy VI HD-2D player runs the original SNES game inside LakeSnes and rebuilds scenes as 3D dioramas with a live F1 toggle."
summary: "On December 26, 2026, developer saieno shipped Final Fantasy VI HD-2D—an unofficial PC player built over eight years that lets you hit F1 mid-scene to swap between the 1994 SNES game and a lit, widescreen version."
tags: ["Pixel art", "Game art direction", "Indie development"]
categories: ["Game history", "Pixel art"]
cover: "/img/covers/ff6-hd2d-fan-project.webp"
comments: true
primary_keyword: "final fantasy vi hd 2d fan project"
primary_question: "How does saieno's Final Fantasy VI HD-2D fan project work?"
answer: "Final Fantasy VI HD-2D runs a user-supplied SNES ROM inside the LakeSnes emulator while a custom OpenGL 4.5 renderer reads each live scene and rebuilds it as a widescreen HD-2D diorama—keeping original character sprites intact while adding dynamic lighting, depth of field, reflections, and 3D models for airships. Pressing F1 toggles between the original SNES view and HD-2D without restarting."
series: "pixel-rendering"
series_group: "Hybrid 2D/3D Pipelines"
series_order: 3
series_note: "Live LakeSnes emulation paired with a real-time OpenGL 4.5 HD-2D renderer."
---

Every time Square Enix announces a new HD-2D remake, the replies always ask the same thing: *what about Final Fantasy VI?*

On December 26, 2026 (UTC), an indie developer named **saieno** (Saieno Studios) put out an unofficial PC answer on GitHub—and pushed an AMD graphics fix (`1.0.0a`) about ten hours later.

The project is called **Final Fantasy VI HD-2D**. Look at the opening march into Narshe below: the three Magitek walkers are still pixel art, yet their orange headlamps actually light up the falling snow in front of them.

![Three Magitek Armor walkers marching through falling snow lit by orange headlamps in Final Fantasy VI HD-2D](/img/editorial/ff6-hd2d-magitek.webp)
*The opening march into Narshe. Pixel riders stay intact, while orange headlamps catch the snow drifting across the road.*

## How does it run the real 1994 game?

Usually, fan remakes rebuild everything from scratch in Unreal or Unity. That takes forever, and little timing details almost always feel slightly off.

Saieno skipped the rebuild. Your own original SNES ROM runs underneath in **LakeSnes** (an SNES emulator), which keeps handling all the walking, dialogue, menus, and fights exactly like 1994.

On top of that, a separate graphics renderer watches what is happening on screen and draws a 3D, widescreen version in real time—keeping the character sprites flat and crisp while adding streetlamps, water reflections, shadows, and soft background blur. (It requires **OpenGL 4.5** on Windows or Linux.)

Press **F1** at any second, and it flips right back to the original 4:3 SNES screen. Hit **F1** again, and the fire, lighting, and widescreen view snap straight back—without restarting the game or moving Kefka a single pixel.

![Vertical comparison showing the exact same Figaro Castle frame on original SNES 4:3 versus the HD-2D renderer](/img/editorial/ff6-hd2d-before-after.webp)
*Same moment outside Figaro Castle, one F1 press apart. Even Kefka’s dialogue box stays right where it is.*

It sits in a neat corner next to the other pixel-and-3D tricks we have covered here: [*A Short Hike*](/posts/a-short-hike-art-style.html/) squashes live 3D into low-res blocks, [*Eastward*](/posts/eastward-art-style.html/) splits 2D buildings into layers with hand-painted bump maps, and [*Animal Well*](/posts/animal-well-art-style.html/) wraps glowing fluid smoke around a 320×180 grid. This one leaves the 1994 game alone and dresses it in modern light on the fly.

![Terra standing on Narshe's wooden bridge at night with glowing yellow windows and drifting chimney smoke](/img/editorial/ff6-hd2d-narshe.webp)
*Narshe at night. Glowing yellow windows, blue snow on the roofs, and chimney smoke drifting under the bridge.*

## What broke when the screen got wider?

Turning a 4:3 TV game into widescreen sounds simple until you hit the shortcuts artists hid past the edge of the screen.

Saieno’s public `HISTORY.md` log is full of honest little fixes like that. During the **Phantom Train** boss fight, version `1.0.0` animated the wheels and connecting rods to make one full turn every **24 frames**.

Then widescreen caused a weird seam. Because the train’s roof and lower body repeated at different tile spacing, extending both sides evenly left a visible crack on the right edge (*“using the same spacing for both left a seam at the right edge”*). Saieno had to extend the top and bottom separately so the train stayed in one piece.

![Sabin, Shadow, and Cyan facing the Phantom Train in a misty blue forest in Final Fantasy VI HD-2D](/img/editorial/ff6-hd2d-phantom-train.webp)
*The Phantom Train battle: spinning wheels underneath, misty trees behind, and crisp menus up front.*

A few objects couldn’t stay flat at all. For the **Blackjack** and **Falcon** airships, saieno built matching 3D models guided by the original world-map sprites, down to their colors, spinning propellers, and a separate parked model for the Blackjack.

![The Falcon airship rebuilt in 3D flying above glowing sunset water in Final Fantasy VI HD-2D](/img/editorial/ff6-hd2d-falcon.webp)
*The Falcon rebuilt in 3D over sunset water, with the distant horizon softly blurred out.*

![Ultros on the Opera House stage with glowing audience balconies blurred softly in the background](/img/editorial/ff6-hd2d-opera.webp)
*Inside the Opera House, soft background blur pulls the audience back so Ultros and the party stand out cleanly.*

## Eight years of checking the tiny stuff

Development started around **September 2018**. By the time `1.0.0` went live on December 26, 2026, the project had gone through nine full milestone cycles (`0.1.0` through `0.9.19`).

![Vertical summary card showing FF6 HD-2D development numbers from HISTORY.md](/img/editorial/ff6-hd2d-stats-card.webp)
*Numbers from the project’s `HISTORY.md`. Build and launch counts are estimates from the developer’s logs.*

In a game this big, fixing one doorway can quietly break a cutscene ten hours later. So saieno built scripted playthrough runners and **194 automated tests** that booted the game thousands of times to check scenes and save screenshots across towns, caves, the Opera House, and ultrawide views like Doma Castle.

![Doma Castle rendered in ultrawide aspect ratio in Final Fantasy VI HD-2D](/img/editorial/ff6-hd2d-doma.webp)
*Doma Castle running in ultrawide, with crisp brick walls up front and soft blur behind.*

## What you need before trying it

A few straight notes from the project README:

* **Bring your own game file:** No ROM or music is included. You need a legal `.sfc` or `.smc` copy of *Final Fantasy III* (US) or *Final Fantasy VI* (Japan). **US 1.0** has full HD-2D support; US 1.1 and Japan 1.0 have partial support and drop back to original graphics on unrecognized scenes.
* **PC requirements & size:** Windows 10/11 or Linux (x86-64) with an **OpenGL 4.5** graphics driver. The `1.0.0a` Windows download is only **13.7 MiB** (11.5 MiB on Linux).
* **Optional soundtrack swap:** The SNES music stays the default, though if you own the Steam version of the *Pixel Remaster*, the **Audio** menu lets you import its soundtrack from your own install.
* **Closed renderer code:** The playable builds and `HISTORY.md` notes are public on GitHub, though the renderer’s source code is not.

*(Just want to test clean nearest-neighbor scaling on your own pixel sprites without blur? Try our [Pixel Resizer](/pixel-resizer/).)*

Eight years, 3,129 commits, and an AMD fix ten hours after launch. If you still have a US 1.0 copy sitting on your drive, press **F1** once outside Figaro Castle—watching a 1994 screen jump forward thirty years without moving a single line of Kefka’s text is hard to beat.

## Sources & image credits

* [GitHub — `saieno/FF6-HD2D` project page & README](https://github.com/saieno/FF6-HD2D)
* [GitHub — `HISTORY.md` development log (2018–2026)](https://github.com/saieno/FF6-HD2D/blob/main/HISTORY.md)
* [GitHub — Releases (`1.0.0a` AMD GPU fix, Dec 27, 2026)](https://github.com/saieno/FF6-HD2D/releases/tag/1.0.0a)
* [80 Level — Coverage of *Final Fantasy VI HD-2D* (Dec 28, 2026 UTC)](https://80.lv/articles/this-fan-project-finally-lets-you-play-the-original-final-fantasy-vi-in-hd-2d/)
* [GitHub — LakeSnes emulator](https://github.com/angelo-wf/LakeSnes)

*Project screenshots via `saieno/FF6-HD2D` on GitHub. Original Final Fantasy VI characters, sprites, and artwork belong to Square Enix; third-party game screenshots are excluded from this site's CC license.*
