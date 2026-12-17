---
title: "Why Pixel Art Looks Blurry on Discord (And Exact Sizes to Fix It)"
slug: "why-pixel-art-looks-blurry-on-discord"
date: 2026-12-17T11:55:00+08:00
lastmod: 2026-12-17T11:55:00+08:00
draft: false
author: "Pixel Dango"
description: "Why 16x16 and 32x32 pixel art turns blurry in Discord chat, avatars, and emojis—plus an integer scaling reference table and a free browser Nearest Neighbor resizer."
summary: "Discord stretches small 1x sprites with smooth browser filtering and compresses tiny files. Upscale by an integer multiple with Nearest Neighbor before uploading to keep every pixel sharp."
tags: ["Pixel art", "Indie development"]
categories: ["Pixel art", "Technical notes"]
cover: "/img/covers/why-pixel-art-looks-blurry-on-discord.webp"
comments: true
primary_keyword: "why pixel art looks blurry on discord"
primary_question: "Why does pixel art look blurry on Discord, and how do you fix it?"
answer: "Pixel art looks blurry on Discord because uploading a small 1x canvas (like 16x16 or 32x32) forces Discord and the browser to stretch it using smooth bilinear filtering and lossy recompression. To fix it, upscale your sprite by an exact integer multiple (4x, 8x, or 16x) using Nearest Neighbor interpolation to at least 256x256 or 512x512, and export as a lossless PNG."
---

You spend an hour cleaning up a crisp `32×32` sprite, drop the PNG straight into a Discord channel—or set it as your profile picture—and it immediately turns into a smudged, fuzzy blob.

The drawing itself is fine. The problem is that Discord treats a `32×32` image like a tiny photograph, stretching it up to fit the chat embed or avatar frame with **smooth (bilinear/bicubic) filtering** instead of hard pixel blocks.

If you just want to fix an existing sprite in a few seconds without opening an art program, drop it into our free browser-based [Pixel Art Nearest Neighbor Resizer](/pixel-resizer/) and export an `8×` or `16×` PNG. If you want to know why Discord blurs sprites in the first place—and which exact sizes work best for chat, PFPs, emojis, and stickers—here is the breakdown.

## Why Discord makes pixel art look blurry

Three things happen the moment you upload a raw `1×` sprite to Discord:

1. **Discord stretches small images smoothly:** When a `16×16` or `32×32` PNG is displayed in a chat preview or avatar circle, the client scales it up to several hundred pixels wide. Without Nearest Neighbor scaling, every sharp pixel corner gets blended into its neighbors, creating soft gray halos.
2. **Small files and avatars get recompressed:** Discord optimizes uploaded media and profile pictures (PFPs) for fast loading. Tiny images, JPEGs, or oversized files with heavy compression get hit hardest, leaving muddy artifacts around dark outlines.
3. **Non-integer sizing warps pixel grids:** If you resize a `32×32` sprite to `100×100` (`3.125×`) or `500×500` (`15.625×`), pixels cannot split evenly across screen dots. Some rows become `15px` tall while others become `16px` tall, making lines look uneven even before Discord touches them.

![Side-by-side comparison of a 32x32 pixel dango uploaded raw vs upscaled 8x with Nearest Neighbor in Discord chat](/img/editorial/discord-pixel-art-blur-vs-crisp.webp)
*Left: uploading a raw 32×32 PNG lets Discord smooth every edge. Right: upscaling 8× to 256×256 with Nearest Neighbor keeps every square pixel intact.*

## Quick-reference size table for Discord (by native canvas)

Keep your `1×` master file safe for game engines, then export a **separate upscaled PNG** for Discord using an exact integer multiple:

| Native Canvas | Chat Embed (8×–16×) | Discord PFP / Avatar | Custom Emoji (128×128 max) | Discord Sticker (320×320) |
| :--- | :--- | :--- | :--- | :--- |
| **`16×16`** | `256×256` (`16×`) or `512×512` (`32×`) | `256×256` (`16×`) or `512×512` (`32×`) | `128×128` (`8×`) | `320×320` (`20×`) |
| **`32×32`** | `256×256` (`8×`) or `512×512` (`16×`) | `256×256` (`8×`) or `512×512` (`16×`) | `128×128` (`4×`) | `320×320` (`10×`) |
| **`64×64`** | `512×512` (`8×`) | `256×256` (`4×`) or `512×512` (`8×`) | `128×128` (`2×`) | `320×320` (`5×`) |
| **`128×128`** | `512×512` (`4×`) | `256×256` (`2×`) or `512×512` (`4×`) | `128×128` (`1×`) | `256×256` (`2×`) + pad to `320×320` |

**Why `512×512` is the safest default for chat:** At `512×512`, Discord does not need to stretch your sprite upward to fill a message preview, and each original pixel is already `8px` or `16px` wide—so even minor browser downscaling stays noticeably sharper than a raw `32×32` upload.

## Why your Discord PFP still looks blurry (or gets clipped)

Discord avatars have two extra traps beyond chat embeds:

- **Minimum size is `128×128`, but `512×512` holds up better:** Even though Discord displays avatars small in chat, clicking a profile opens a larger preview. Exporting your pixel PFP at **`256×256` or `512×512`** (`8×` or `16×` for a `32×32` sprite) prevents Discord from upscaling a tiny file on profile popouts.
- **Circle crop eats the corners:** Discord crops every square avatar into a circle. If your character's ears, hat, or outline touch the outer 15% of the square, they will be sliced off. Add a few pixels of solid or transparent padding around your `1×` sprite *before* upscaling.

![Diagram showing Discord circular PFP crop over a 512x512 upscaled pixel sprite and a 4-step checklist](/img/editorial/discord-pfp-pixel-crop-guide.webp)
*Center your pixel character inside the inner circle before exporting at 256×256 or 512×512, and always export as a static PNG.*

## How to upscale pixel art for Discord without blurring

### Option 1: Instant browser fix (no software needed)

If your sprite is already exported as a `1×` PNG or WebP, open the [Pixel Art Nearest Neighbor Resizer](/pixel-resizer/):

1. Drop your `16×16`, `32×32`, or `64×64` image into the canvas.
2. Pick **`8×`** or **`16×`** (aim for `256px`–`512px` wide for chat and PFPs, or `128px` for custom emojis).
3. Download the lossless PNG and upload that copy to Discord.

Want to test a custom pixel avatar from scratch first? You can also generate and hand-edit a `16×16` or `32×32` sprite in the [Pixel Dango Maker](/pixel-dango/) and export a crisp `512×512` PNG directly.

### Option 2: Desktop editors (Aseprite, Krita, Photoshop, GIMP)

- **Aseprite:** **File → Export → Export As...** → set **Resize** to `800%` or `1600%` and export as a lossless PNG.
- **Krita:** **Image → Scale Image To New Size** → set **Filter** to **Nearest Neighbour** → multiply by `8` or `16` → export PNG.
- **Photoshop:** **Image → Image Size** → set **Resample** to **Nearest Neighbor (hard edges)** → multiply by an exact integer → save as PNG.
- **GIMP:** **Image → Scale Image** → set **Interpolation** to **None** → scale by an integer → export PNG.

For a deeper checklist covering Procreate, CSS `image-rendering: pixelated`, and why non-integer scaling warps sprites, see our full [Pixel Art Nearest Neighbor Export Guide](/posts/pixel-art-nearest-neighbor-export.html/).
