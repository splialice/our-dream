---
title: "Dead Cells Art Style: How 3D Models and Normal Maps Built Fluid 2D Pixel Art"
slug: "dead-cells-art-style"
date: 2026-12-25T17:50:00+08:00
lastmod: 2026-12-25T18:33:00+08:00
draft: false
author: "Pixel Dango"
description: "Why Dead Cells moves faster and smoother than traditional hand-drawn sprites—how artist Thomas Vasseur rendered low-res 3D rigs without anti-aliasing, exported per-frame normal maps, and lit outlineless pixel art in real time."
summary: "Run through Dead Cells' opening jail corridor for thirty seconds and something feels suspiciously silky for a pixel-art platformer. Turns out one solo artist had a very clever 3D shortcut hiding backstage."
tags: ["Pixel art", "Game art direction", "Indie development"]
categories: ["Game history", "Pixel art"]
cover: "/img/covers/dead-cells-art-style.webp"
comments: true
primary_keyword: "dead cells art style"
primary_question: "Is Dead Cells hand-drawn pixel art or 3D?"
answer: "Dead Cells uses flat 2D pixel-art sprite sheets in-game, but its characters and monsters were modeled and animated in 3D first. Artist Thomas Vasseur rendered rigged 3ds Max models at tiny resolution without anti-aliasing to produce crisp pixel frames, exported matching normal maps so flat sprites react to 3D lighting, and layered bold 2D slash effects on top."
series: "pixel-rendering"
series_group: "Hybrid 2D/3D Pipelines"
series_order: 1
series_note: "Offline 3D rigs baked down to ~50–60px sprites plus normal maps for real-time lighting."
---

Give yourself thirty seconds in the opening jail corridor of *Dead Cells*. Roll under a gate. Draw a bow. Slam a hammer into the floorboards.

Notice two weird things right away. Everything moves with a buttery, weighty snap you almost never get from hand-drawn pixels—and every time you jog past a barred window or a burning brazier, warm light actually wraps around the Prisoner's scarf and shoulders like a tiny carved figurine.

When Motion Twin shipped 1.0 on August 6, 2018, a lot of us figured some huge animation squad had been living in Aseprite for years, placing every pixel by hand. Nope. For the entire first year of development, **Thomas Vasseur** was the studio's *only* artist.

As Vasseur later admitted in his *Game Developer* breakdown (*Using a 3D pipeline for 2D animation in Dead Cells*), hand-drawing hundreds of weapons and monsters frame by frame would have broken him the second a designer casually said, "Hey, can we shave three frames off this sword swing?" Redrawing twenty sprites in tears wasn't an option. So he found a much smarter shortcut—and accidentally stumbled into the game's whole look.

![Golden sunlight pouring through a barred prison window onto the Prisoner in Dead Cells](/img/editorial/dead-cells-shot-6.webp)
*Jogging past a cell window: that warm beam hits the left rim of the Prisoner's scarf, cyan arm, and stone wall like a stage spotlight.*

## Wait—that tiny pixel guy is wearing a 3D skeleton

If you caught yesterday's look at [*A Short Hike*'s art style](/posts/a-short-hike-art-style.html/), that game keeps a live 3D island running on screen and squashes it through a low-resolution camera in real time. *Dead Cells* flips the trick completely upside down. **Once you boot the game, you are looking at pure, flat 2D sprite sheets.** All the 3D work happens offline behind the curtain before the game ever ships.

Vasseur's routine for every new hero or monster was refreshingly scrappy. Sketch a fast 2D pixel sheet first just to nail the proportions and colors. Build a rough, low-detail 3D model and skeleton in **3ds Max**. Done—suddenly combat tuning didn't ruin anyone's week:

* Want a heavy broadsword to feel snappier? Slide two keyframes on the 3D timeline and re-export in a few minutes. No crying over twenty ruined sprite frames.
* Need a fresh enemy before Friday? Borrow an existing monster rig, swap out a limb or weapon, and keep the exact same weight and posture.

Then came the magic shrink ray. Motion Twin fed those smooth 3D animations into a tiny custom renderer, scaled humanoid characters down to roughly **50 to 60 pixels tall**, and turned **anti-aliasing** completely off. Anti-aliasing is the polite blending that tries to soften jagged edges—kill it, and every polygon edge just snaps straight onto hard little grid squares. Instant crisp pixels, the exact same sharp integer snap you get when previewing sprites in our [Pixel Resizer](/pixel-resizer/).

![Zoomed comparison of the Prisoner sprite in window light alongside the 4-step Dead Cells 3D-to-2D pipeline](/img/editorial/dead-cells-pipeline-zoom.webp)
*Zoomed 4x on the Prisoner: zero black border, clean chunky pixels, and window light catching only the bits facing the sun.*

## Teaching flat stickers which way the light hits

There's a catch, though. Flat 2D pixel sprites sitting next to roaring torches and bubbling acid vats usually look like cheap paper stickers glued onto the monitor.

So whenever Vasseur's renderer spat out a normal color frame, it quietly spat out a twin image right next to it: a **normal map**. Don't let the textbook name scare you—it's just a rainbow-tinted cheat sheet packed inside red, green, and blue channels. Each pixel whispers a single hint to the game engine: *back when I was 3D, I was facing left. Or straight up. Or directly toward the camera.*

A lightweight toon lighting shader reads that cheat sheet live during your run, and suddenly flat pixels start behaving like solid little toys:

* Step into the **Prisoners' Quarters** window beam above, and the yellow sunlight hugs only the pixels angled toward the glass while the shaded trouser leg stays cool slate-blue.
* Drop down into the **Toxic Sewers** below, and neon-green acid pools splash glowing green light straight up onto pipes, skulls, and the bottoms of the Prisoner's boots.

![Acid-green sewer pools casting neon underlighting across dark pipes and glowing enemies in Dead Cells](/img/editorial/dead-cells-shot-2.webp)
*Down in the Toxic Sewers, bubbling acid lights up the underside of ledges, pipes, and skeleton boots on the fly.*

And because that edge light—**rim lighting**, basically a backstage spotlight tracing a jacket so you pop off the wall—already carves out every shoulder pad and cloth fold, *Dead Cells* got away with ditching traditional black outlines almost completely. Compare that with classic 2D games that have to paint dark or colored borders just to keep sprites legible (you can flip between solid, colored, and outlineless styles side-by-side in our [Pixel Art Outlines tool](/pixel-outline/)).

## Big messy slash arcs save it from feeling underwater

Watch that mid-air hammer slam below for a second. Your brain immediately reads weight, speed, and sheer bad news for the skeleton underneath—mostly because of that giant crimson crescent tearing across half the room and the burst of orange fire erupting on impact.

![The Prisoner leaping mid-air with a hammer and a giant crimson slash arc in Dead Cells](/img/editorial/dead-cells-shot-1.webp)
*The body comes from a 3D rig; that loud crimson crescent and orange floor blast are pure hand-drawn 2D attitude.*

That red arc isn't just showing off. Computer-interpolated 3D animation has a notorious blind spot: it's *too* polite. When software smoothly fills in sixty evenly spaced frames between two poses, a furious sword swing loses its bite and starts floating like an underwater puppet.

Motion Twin snapped it back to life by marrying snappy keyframed 3D poses with loud, hand-drawn **2D smear arcs** and flashes. The same gut-check readability shows up everywhere else, too—yanking a monster across a forest gap on a taut iron chain, or trading arrows across Stilt Village rooftops while stun sparks and bright trails scream *dodge this now* long before you could ever count frames.

![Yanking an enemy across a misty forest gap with a horizontal chain in Dead Cells](/img/editorial/dead-cells-shot-5.webp)
*Dark ledges, one taut iron chain, a loud pink impact flash—you read the whole move in half a blink.*

## Turn off the floor lights so the fight stays loud

Still, pull away black outlines from a 50-pixel character and throw them into a frantic brawl, and a cluttered wall will swallow them whole. *Dead Cells* fixes that by letting each biome split neatly into shadows up front and glowing haze behind.

![Sampled color palettes from Dead Cells' Prisoners' Quarters, Toxic Sewers, and Black Bridge boss arena](/img/editorial/dead-cells-biome-palettes.webp)
*Real swatches pulled from Prisoners' Quarters, Toxic Sewers, and the Black Bridge—dark floors, bright fog behind.*

Walkable platforms, stone ledges, and pipes stay crushed down near black—charcoal, midnight navy (`#0A223C`), or near-black sewer green (`#01160C`). Meanwhile, everything behind the fight melts into soft, saturated fog: hanging cages, cyan forest trunks, misty village roofs. That warm-to-cool [hue shifting](/hue-shifter/) quietly shoves the background backward so foreground [character silhouettes](/posts/why-game-characters-need-distinct-silhouettes.html/) leap right off the screen. And whenever the game really wants your eyes somewhere specific, it drops a bright landmark—a warm yellow lantern window in Stilt Village, electric-blue arena barriers, or a giant amber full moon behind the Black Bridge.

![Foggy teal rooftops and glowing yellow windows in Stilt Village during ranged combat](/img/editorial/dead-cells-shot-4.webp)
*Stilt Village keeps the boardwalk dark so foggy teal roofs and glowing lantern windows stay strictly in the background.*

![Fighting The Concierge on the Black Bridge in front of a giant golden full moon](/img/editorial/dead-cells-shot-3.webp)
*Big amber moon, twin blue barriers, dark stone bridge—both fighters and that fiery red aura pop like paper cutouts against a spotlight.*

---

If you're making a fast 2D action game on a small team, don't let pride trap you into hand-redrawing every walk cycle ten times. Let 3D skeletons take the beating where tuning hurts most, kill anti-aliasing so the pixels stay crunchy, and borrow normal maps when you want light to hug a character without drawing chunky black borders. Save your hand-drawn 2D magic for the loud smear arcs and impact sparks—then dim the floor, light up the fog behind it, and let that silhouette fly across the bridge.
