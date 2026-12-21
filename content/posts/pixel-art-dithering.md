---
title: "Pixel Art Dithering: When Checkerboard Shading Helps (and When It Ruins Sprites)"
slug: "pixel-art-dithering"
date: 2026-12-21T15:05:00+08:00
lastmod: 2026-12-21T15:05:00+08:00
draft: false
author: "Pixel Dango"
description: "See flat bands, clean edge dithering, and over-dithered sprites side by side—and learn when checkerboard pixel shading softens a gradient without turning small sprites into noisy static."
summary: "Drop a few alternating dots between two shades of blue and your eyes blend them together. Push that checkerboard across an entire 24x24 sprite, though, and everything turns into gravel."
tags: ["Pixel art", "Indie development"]
categories: ["Pixel art", "Game design"]
cover: "/img/covers/pixel-art-dithering.webp"
comments: true
primary_keyword: "pixel art dithering"
primary_question: "When should you use dithering in pixel art, and when should you stick to flat shading?"
answer: "Use restrained edge dithering—such as a narrow strip of 1x1 checkerboard or 2x2 Bayer dots—when bridging wide color transitions like skies, light shafts, or large curved surfaces on a limited palette. Avoid over-dithering small 16x16 or 32x32 sprites, where scattered dots break silhouettes and turn clean forms into noisy static."
---

When you only have two shades of blue to paint a sky, a hard horizontal line between them looks like a staircase. Drop a few alternating dots along that seam, though, and your eyes quietly blend the two colors together from a few feet away—like the paper grain in an old comic strip.

That small trick is **dithering**, and it is one of the first things people get excited about when they start drawing pixel art. It feels a bit like magic: you haven't added a third color to your palette, yet the surface suddenly looks softer and deeper than a flat fill.

## Why a clean checkerboard works—and where it starts fighting you

The simplest version is a **1×1 checkerboard** sitting right where two colors meet. On a wide sky, a calm ocean, or a rounded stone pillar, that little strip of alternating pixels eases the jump from light to shadow without cluttering the silhouette.

The trouble starts when you keep going. Push that checkerboard across an entire character coat, across the grass, and into a tiny face, and the texture stops looking soft. Every edge begins to buzz like static on an old television. On small sprites especially, too much dithering steals attention away from the shape you worked so hard to make readable.

![Side-by-side 24x24 orb sprite showing Flat Bands, Edge Dithering, and Over-Dithered Fill](/img/editorial/pixel-art-dithering-three-ways.webp)
*The exact same 24×24 orb with three shading choices: calm flat bands (left), a narrow checkerboard bridge (center), and dots pushed across the whole surface (right).*

Looking at the same sprite three ways side by side usually clears things up faster than any rulebook:

- **Flat bands:** Clean and readable at a glance, especially on [16×16 or 32×32 sprites](/posts/16x16-vs-32x32-pixel-art.html/) where every pixel has to stay calm.
- **Restrained edge dithering:** A narrow strip of checkerboard or 2×2 dots along the shadow boundary—just enough to soften a sky or curved orb without losing the form.
- **Over-dithered fill:** Dots scattered everywhere across the sprite, which turns a simple character into noisy gravel.

## A quiet rule of thumb before you dot anything

Try finishing your sprite with **solid color bands first**. Zoom out to `1×`—not the giant zoomed-in grid, just the real size a player will actually see on screen. If the shadow already reads cleanly, leave it alone.

Only reach for dithering on wide backgrounds, glowing light shafts, or curved surfaces that genuinely feel too harsh without a bridge between two tones. (If you want to see how far that discipline can scale in 3D, look at how [Return of the Obra Dinn](/posts/return-of-the-obra-dinn-art-style.html/) balances Bayer grids and blue noise across an entire ship without letting the dots strobe.)

And once you do finish a dithered sprite, protect those alternating pixels when you share it online: a single smooth resize will blur a 1×1 checkerboard into solid mud, so always export an integer multiple through a [Nearest Neighbor resizer](/pixel-resizer/) before uploading.
