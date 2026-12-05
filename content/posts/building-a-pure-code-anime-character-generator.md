---
title: "Building a Pure-Code Anime Character Generator: Zero Assets, Zero AI"
slug: building-a-pure-code-anime-character-generator
date: 2026-12-05T10:30:00+08:00
lastmod: 2026-12-05T10:30:00+08:00
draft: false
author: "Pixel Dango"
description: "How Pixel Dango's pure-code SVG anime character generator works under the hood: deterministic four-segment seeds, Catmull-Rom hair curves, anti-clipping rules, and the DOM stutter we fixed."
summary: "Twelve static files, 145 KB uncompressed, no PNG packs and no AI API. How we built a deterministic SVG anime portrait generator and fixed the bugs that showed up after embedding it."
tags: ["character design", "build log", "indie development"]
categories: ["Site building"]
cover: "/img/covers/pure-code-anime-generator.svg"
comments: true
---

You can try the tool first on the [Anime Character Generator](/generator/) page. This post is the technical breakdown of how it works, why we built it this way instead of using PNG layers or an AI endpoint, and what actually broke once we embedded it into this site.

The entire generator is 12 static files — HTML, CSS, and vanilla JavaScript — totaling about **145 KB uncompressed** (roughly 25–30 KB over gzip). There is no backend, no database, no external font or icon CDN, no image pack, and no AI API. Every portrait is computed from scratch in the browser as a self-contained SVG and can be exported as vector SVG or a 1024px / 2048px PNG.

## Why "pure code + anime style" is an oddly empty niche

If you look at character creators on the web, almost all of them fall into one of three buckets:

1. **Hand-drawn PNG dress-up makers** (Picrew, Charat, Neka). Artists draw hundreds of transparent PNG layers. The art ceiling is high, but the tools are tied to heavy image packs, random rolls often produce clashing colors, and licenses almost always forbid commercial use or embedding in your own code.
2. **AI / diffusion generators**. High painterly ceiling, but every generation costs GPU compute, introduces server queues or API bills, and makes deterministic "lock the face, reroll only the outfit" controls awkward.
3. **Open-source procedural SVG avatar libraries** (DiceBear, Avataaars, Multiavatar, Boring Avatars). Same engineering model — feed in a seed, get an instant SVG locally at zero cost. Yet almost every popular library in this category leans toward flat Western cartoon, geometric shapes, or pixel art.

That gap exists mostly because of a skill-tree split: illustrators who know anime proportions have no reason to debug cubic Bézier normals when they can export PNGs to Picrew, and engineers who enjoy procedural vector math usually reach for geometric or pixel avatars instead.

## Four-segment deterministic seeds

A single random seed makes it easy to reproduce a character, but hard to tweak one part without losing everything else. Instead of one hash, the generator uses a **four-segment seed**:

```
HAIR-FACE-OUTFIT-COLORS
```

Each segment is 4 characters drawn from a 32-character alphabet (`A-Z`, `2-9`, omitting ambiguous `0/O/1/I`). When a character is generated, each category gets its own isolated `Mulberry32` PRNG stream seeded from its own segment:

```js
const hair   = genHair(new RNG('hair:' + seg.hair));
const face   = genFace(new RNG('face:' + seg.face));
const colors = genColors(new RNG('colors:' + seg.colors));
const outfit = genOutfit(new RNG('outfit:' + seg.outfit), hair);
```

Two nice properties fall out of this design:

- **Per-part locking is free.** Clicking "Randomize Outfit" only replaces the third segment and keeps the other three intact. The face, hair, and palette stay byte-for-byte identical.
- **Arbitrary strings work as seeds.** If someone types a username or phrase instead of a formatted seed, `parseSeed()` hashes `input + '|' + category` into four valid segments. That makes it trivial to turn any user ID or nickname into a permanent, deterministic anime avatar.

## Drawing anime portraits with math instead of bitmaps

Getting a procedural SVG to read as anime rather than flat geometric clip-art comes down to three details: **curve continuity**, **layer discipline**, and **color harmony**.

- **Smooth curves with Catmull-Rom splines.** Hair silhouettes, bangs, and side locks are defined as control point lists and converted into smooth cubic Bézier `C` commands (`smoothThrough()`), rather than jagged polyline segments.
- **Strict back-to-front layer order.** `render.js` assembles the portrait in a fixed 15-layer stack: geometric backdrop → back hair → body & neck shadow → outfit → neck accessory → ears → face & hair-cast shadow → glasses → side locks → earrings → back hair accessories → front hair & bangs → translucent eyebrows rendered faintly *through* the bangs (a classic anime convention) → front hair accessories.
- **Anti-clipping rules.** Naive randomization puts berets on top of twin buns or ahoge hair spikes, which immediately looks broken. `genOutfit()` filters incompatible accessories based on the rolled hairstyle (for example, hiding berets on high ponytails and clearing ahoge when a beret is worn).
- **Harmonized HSL palettes.** Instead of picking random RGB values for clothes and backgrounds, `genColors()` derives the outfit's primary, accent, and backdrop hues from the eye or hair color using complementary or analogous hue offsets, plus automatic dark/light shade shifts for line art.

## What actually broke after shipping it

Two real bugs showed up the moment we moved the generator from a local standalone folder onto `pixeldango.com`:

### 1. PJAX navigation swallowed the standalone link

This site uses a lightweight PJAX router (`_simple-pjax.js`) that intercepts internal clicks, fetches the target HTML, and swaps `.site-main`. Pointing a top-bar menu item straight to the standalone static page `/tools/anime-generator/` broke clicks because the standalone HTML did not contain a `.site-main` wrapper.

The fix was a dedicated Hugo page at `/generator/` using a custom full-width layout (`body.generator-page` hides both sidebars) that embeds the static app in an iframe and listens for `postMessage` height updates from the app so there are no nested scrollbars.

### 2. Clicking "Generate" had a noticeable micro-stutter

Even though computing the SVG itself took only a few milliseconds, clicking Generate felt sluggish after a few rolls. Tracing the click handler revealed three main-thread bottlenecks:

1. **Duplicate rendering + 2,000+ live SVG nodes in the history bar.** Every click ran `A.render()` a *second* time to build a 96px history thumbnail, then wiped `#history-list` with `innerHTML = ''` and re-parsed all 10 full inline `<svg>` trees from scratch. Worse, all 10 inline thumbnails inherited the subtle CSS breathing animation, running 10 extra SVG animations in the background.
2. **Synchronous layout reflow + `filter: brightness()` repaint.** Triggering the pop animation used `void mount.offsetWidth` (forcing a synchronous reflow) and animated `filter: brightness(1.08)` across a complex SVG, forcing expensive re-rasterization on every frame.

The fix cut the click latency to essentially one frame:

- Reuse the already-rendered SVG string to create a cached Blob URL `<img>` for each history thumbnail (zero second `A.render()`, zero inline SVG nodes, zero background animations).
- Update `#history-list` incrementally (`prepend` the new button, `revokeObjectURL` and remove the 11th) instead of rebuilding the whole list.
- Replace `filter: brightness()` with a pure GPU-composited `transform: scale()` animation triggered via `requestAnimationFrame`, and defer history insertion + `history.replaceState` until after the new portrait paints.

## Honest trade-offs and where this approach fits

Procedural SVG is not trying to beat a 200-hour hand-painted Picrew pack or a diffusion model on painterly shading. If you need a bespoke key visual, hire an artist.

Where a 145 KB pure-code generator actually shines is **engineering utility**:

- Zero per-generation server or API cost, no matter how many times users click it.
- Deterministic default anime avatars generated directly from a user's handle or ID.
- Lightweight, non-repeating NPC portraits for indie RPGs, visual novel prototypes, or jam games without bloating the bundle.

The source code is released under the **MIT License**, and generated artwork is dedicated under **CC0 1.0** (waiving our own rights to the extent permitted by law, without claiming to remove any third-party rights).

If you haven't tried it yet, you can open the [Anime Character Generator](/generator/) directly and roll a few seeds.
