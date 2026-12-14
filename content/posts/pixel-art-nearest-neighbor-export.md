---
title: "Pixel Art Nearest Neighbor Export: How to Upscale Sprites Without Blurring"
slug: "pixel-art-nearest-neighbor-export"
date: 2026-12-14T12:15:00+08:00
lastmod: 2026-12-14T12:15:00+08:00
draft: false
author: "Pixel Dango"
description: "Why pixel art turns blurry when exported or resized, and how to use Nearest Neighbor interpolation, integer scaling, and lossless PNG settings across Aseprite, Photoshop, GIMP, CSS, and online tools."
summary: "If your 16×16 or 32×32 pixel art turns muddy the moment you share it, the problem is almost always interpolation or non-integer scaling. Here is the exact Nearest Neighbor export checklist."
tags: ["Pixel art", "Build log", "Game art direction", "Indie development"]
categories: ["Pixel art", "Technical notes", "Game design"]
cover: "/img/covers/pixel-art-nearest-neighbor-export.webp"
comments: true
primary_keyword: "pixel art nearest neighbor export"
primary_question: "How do you export and upscale pixel art with Nearest Neighbor without blurring?"
answer: "Always work at your 1x native resolution (such as 16x16 or 32x32), upscale using Nearest Neighbor interpolation by an exact integer multiple (2x, 4x, 8x, or 16x), and export as a lossless PNG. If you do not want to open desktop software, you can use a browser-based Nearest Neighbor resizer that sets imageSmoothingEnabled = false."
---

You finish a clean `32×32` sprite, hit export, drop it into Discord or a blog post—and suddenly every sharp edge has a fuzzy gray halo around it.

Nothing is wrong with your drawing. Most image editors, browsers, and social platforms assume every image is a photograph, so they silently smooth pixels together using **bilinear** or **bicubic** resampling.

If you just want to upscale an existing sprite cleanly in two seconds without opening a heavy editor, you can drop it straight into our free browser-based [Pixel Art Nearest Neighbor Resizer](/pixel-resizer/). Otherwise, here is why pixel art blurs on export—and the exact settings that stop it.

## Why pixel art still blurs (even when you think you exported it right)

Almost every blurry pixel art export comes down to one of three mistakes:

1. **You resized with Smooth / Bilinear interpolation:** Smooth resizers blend neighboring pixel colors together to hide stair-stepping. On a photo, that looks natural. On a `16×16` sprite, it ruins every outline. **Nearest Neighbor** does the opposite: it copies each pixel as a solid, unblended block.
2. **You scaled by a non-integer number:** Taking a `32×32` sprite and resizing it to `100×100` creates a `3.125×` scale factor. Because screens cannot draw a fraction of a pixel, some dots become `3px` wide and others become `4px` wide—making your whole sprite look warped. Always scale by clean integer multiples: `2×`, `4×`, `8×`, or `16×`.
3. **The platform compressed your PNG into JPEG:** Some social feeds convert transparent or high-detail PNGs into lossy JPEGs. Exporting with a solid background color (or upscaling to at least `512×512` first) keeps platforms from mangling tiny files.

## 1× native vs. 4×–16× upscaled export

Before you export, decide where the file is going:

- **Going into a game engine (Godot, Unity, GameMaker, RPG Maker):** Export at **`1×` native resolution** (`16×16`, `32×32`, or `64×64`). Game engines handle zoom inside the camera and want the raw, unscaled texture with filtering set to *Nearest / Point*.
- **Going to the web, Discord, X (Twitter), or a portfolio:** Keep your `1×` master file safe, then export a **separate `8×` or `16×` Nearest Neighbor PNG** (such as `256×256` or `512×512`) so viewers and thumbnails never stretch a tiny `32px` file.

## Nearest Neighbor export settings by tool

### Online (No Software Needed)

If you already have a `1×` PNG or WebP sprite and just need a sharp `4×`, `8×`, or `16×` copy for sharing, our [Pixel Art Nearest Neighbor Resizer](/pixel-resizer/) runs locally in your browser with `imageSmoothingEnabled = false`, warns you if a custom dimension breaks integer scaling, and lets you toggle a blurry comparison on the spot.

### Aseprite

Aseprite is built for pixel art, so Nearest Neighbor is the default:

- Go to **File → Export → Export As...**
- Choose **Resize: `400%` / `800%` / `1000%`** (any clean `100%` multiple).
- Save as **`.png`** (never `.jpg`).
- Watch out if you resize the *canvas* itself via **Sprite → Sprite Size**: make sure **Interpolation** stays on **Nearest-neighbor**.

### Photoshop

Photoshop defaults to Bicubic, which is why sprites turn muddy if you do not change two dropdowns:

- When exporting via **File → Export → Export As...**, set **Resample** to **Nearest Neighbor** and use a percentage like `400%` or `800%`.
- Or use **Image → Image Size**, set **Resample** to **Nearest Neighbor (hard edges)**, multiply width/height by an integer, and then save as PNG.
- Also check **Preferences → General → Image Interpolation** if you transform layers inside the document.

### GIMP, Krita, and Procreate

- **GIMP:** Use **Image → Scale Image**, set **Interpolation** to **None** (GIMP's name for Nearest Neighbor), scale by an integer, and export as PNG.
- **Krita:** Use **Image → Scale Image To New Size**, set **Filter** to **Nearest Neighbour**, and export as PNG.
- **Procreate:** Procreate uses bilinear interpolation when scaling selections unless you tap the **Interpolation** button in the Transform toolbar and switch it to **Nearest Neighbor** before dragging—and ideally start on a small canvas and upscale cleanly afterwards.

### HTML, CSS, and JavaScript Canvas

Even a perfectly exported PNG can look blurry on a webpage if CSS stretches it. Add this to pixel images in CSS:

```css
img.pixel-art {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
```

And if you are drawing or exporting sprites via HTML5 Canvas (the same technique we used when building the [Pixel Dango Maker](/pixel-dango/)), set `ctx.imageSmoothingEnabled = false` **every time the canvas width or height changes**, because resizing a `<canvas>` resets its context state back to smoothed.

## When you should NOT use Nearest Neighbor

Nearest Neighbor is a specialist tool, not a universal upgrade. Keep it for pixel art, retro tilesets, UI icons, and QR codes. Avoid using it on real-world photographs, watercolor illustrations, or soft gradients—because it never blends colors between pixels, enlarging or shrinking a photo with Nearest Neighbor creates harsh, jagged stair-stepping.
