#!/usr/bin/env python3
"""
Generate social media and Instagram images for Yellow Wing Roasters.
Uses high-resolution Audubon feather cutout and local Figtree font.

Outputs:
  - images/social/instagram-avatar-cream.png       (1080x1080, 1:1, circle safe-zone)
  - images/social/instagram-avatar-dark.png        (1080x1080, 1:1, circle safe-zone)
  - images/social/instagram-post-portrait.png      (1080x1350, 4:5, standard feed post)
  - images/social/instagram-post-portrait-dark.png (1080x1350, 4:5, dark feed post)
  - images/social/instagram-post-square.png        (1080x1080, 1:1, square feed post)
  - images/social/instagram-story.png              (1080x1920, 9:16, stories / reels)
  - images/social/social-preview-og.png            (1200x630, 1.91:1, web link preview)
"""

import argparse
import os
import sys
from PIL import Image, ImageDraw, ImageFont

# Brand color palette
BG_CREAM = (252, 251, 250)       # #fcfbfa (--ywr-bg)
BG_DARK = (29, 29, 27)           # #1d1d1b (--ywr-ink)
COLOR_GOLD_LIGHT = (240, 200, 56)  # #f0c838 (matches site Yellow Wing)
COLOR_GOLD_DARK = (240, 200, 56)   # #f0c838 gold on dark background
COLOR_DARK = (29, 29, 27)        # #1d1d1b
COLOR_MUTED = (122, 121, 116)    # #7a7974 (--ywr-muted)
COLOR_LIGHT_TEXT = (252, 251, 250)
COLOR_MUTED_LIGHT = (180, 179, 174)

# Local font paths
FONT_FIGTREE = "fonts/figtree-latin.woff2"
FONT_AMATIC = "fonts/amatic-sc-latin-700.woff2"

# Output directory
OUTPUT_DIR = "images/social"

def get_feather_source(feather_path=None):
    if feather_path:
        if not os.path.exists(feather_path):
            raise FileNotFoundError(f"Could not locate feather source: {feather_path}")
        return Image.open(feather_path).convert("RGBA")
    # Prefer uncompressed 32-bit RGBA master cutout (407x1409) over web-optimized 8-bit
    candidates = [
        "assets/source-plates/cutouts/audubon-feather-transparent.png",
        "images/audubon-feather-transparent.png"
    ]
    for p in candidates:
        if os.path.exists(p):
            return Image.open(p).convert("RGBA")
    raise FileNotFoundError("Could not locate audubon-feather-transparent.png")

def get_fonts(title_size, sub_size, tag_size):
    f_title = ImageFont.truetype(FONT_AMATIC, int(round(title_size * 1.42)))

    f_sub = ImageFont.truetype(FONT_FIGTREE, sub_size)
    f_sub.set_variation_by_axes([500])

    f_tag = ImageFont.truetype(FONT_FIGTREE, tag_size)
    f_tag.set_variation_by_axes([400])
    return f_title, f_sub, f_tag

def render_spaced_text(draw, text, cx, y, font, fill, tracking=0):
    chars = list(text)
    char_widths = []
    for c in chars:
        bbox = draw.textbbox((0, 0), c, font=font)
        char_widths.append(bbox[2] - bbox[0])
    total_w = sum(char_widths) + tracking * (len(chars) - 1)
    
    cur_x = cx - (total_w / 2.0)
    for i, c in enumerate(chars):
        draw.text((cur_x, y), c, font=font, fill=fill)
        cur_x += char_widths[i] + tracking

def resize_feather(feather, target_h):
    aspect = feather.width / feather.height
    target_w = int(target_h * aspect)
    return feather.resize((target_w, target_h), Image.Resampling.LANCZOS)

def create_avatar(feather, bg_color, output_path, transparent=False, crop_tight=False):
    """1080x1080 Profile Picture: scaled to 940px to prominently fill the circle crop."""
    canvas_bg = (0, 0, 0, 0) if transparent else bg_color
    img = Image.new("RGBA", (1080, 1080), canvas_bg)
    target_h = 940
    f_resized = resize_feather(feather, target_h)
    x = (1080 - f_resized.width) // 2
    # Optical center adjustment: -10px vertically so the fuller plume is centered
    y = (1080 - target_h) // 2 - 10
    img.paste(f_resized, (x, y), f_resized)
    if crop_tight:
        # Compute bbox from the feather alpha mask so solid backgrounds crop tightly too
        mask_img = Image.new("RGBA", (1080, 1080), (0, 0, 0, 0))
        mask_img.paste(f_resized, (x, y), f_resized)
        bbox = mask_img.getbbox()
        if bbox:
            img = img.crop(bbox)
    img.save(output_path, "PNG", optimize=True)
    print(f"  ✓ {output_path} ({img.width}x{img.height})")

def create_social_card(
    feather,
    output_path,
    width,
    height,
    title_size,
    sub_size,
    tag_size,
    feather_h,
    gap_feather_title,
    offset_sub,
    offset_tag,
    tracking_title,
    tracking_sub,
    start_y=None,
    bg_color=BG_CREAM,
    dark_mode=False,
    include_feather=True,
    include_quote=True,
    transparent=False,
    crop_tight=False,
    bw=False,
):
    """Render a social card with optional feather, quote, transparency, tight cropping, and B&W mode."""
    # Always render onto a transparent layer first so tight bbox works for solid backgrounds too
    layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    f_title, f_sub, f_tag = get_fonts(title_size, sub_size, tag_size)

    if bw:
        gold_col = COLOR_LIGHT_TEXT if dark_mode else COLOR_DARK
        sub_col = COLOR_LIGHT_TEXT if dark_mode else COLOR_DARK
        tag_col = COLOR_MUTED_LIGHT if dark_mode else COLOR_MUTED
    else:
        gold_col = COLOR_GOLD_DARK if dark_mode else COLOR_GOLD_LIGHT
        sub_col = COLOR_LIGHT_TEXT if dark_mode else COLOR_DARK
        tag_col = COLOR_MUTED_LIGHT if dark_mode else COLOR_MUTED
    cx = width // 2

    sub_h = sub_size
    tag_h = tag_size
    text_block_h = (offset_tag + tag_h) if include_quote else (offset_sub + sub_h)
    total_h = (feather_h + gap_feather_title + text_block_h) if include_feather else text_block_h

    if include_feather and include_quote and start_y is not None:
        top_y = start_y
    else:
        top_y = (height - total_h) // 2

    if include_feather:
        f_resized = resize_feather(feather, feather_h)
        if bw:
            alpha = f_resized.getchannel("A")
            f_resized = f_resized.convert("L").convert("RGBA")
            f_resized.putalpha(alpha)
        f_x = (width - f_resized.width) // 2
        layer.paste(f_resized, (f_x, top_y), f_resized)
        text_y = top_y + feather_h + gap_feather_title
    else:
        text_y = top_y

    render_spaced_text(draw, "YELLOW WING", cx, text_y, f_title, gold_col, tracking=tracking_title)
    render_spaced_text(draw, "ROASTERS", cx, text_y + offset_sub, f_sub, sub_col, tracking=tracking_sub)
    if include_quote:
        draw.text((cx, text_y + offset_tag), "Wake up with a chirp", font=f_tag, fill=tag_col, anchor="mt")

    if transparent:
        img = layer
    else:
        img = Image.new("RGBA", (width, height), bg_color)
        img.alpha_composite(layer)

    if crop_tight:
        bbox = layer.getbbox()
        if bbox:
            img = img.crop(bbox)

    img.save(output_path, "PNG", optimize=True)
    print(f"  ✓ {output_path} ({img.width}x{img.height})")

CARD_SPECS = [
    {
        "name": "instagram-post-portrait",
        "width": 1080, "height": 1350,
        "title_size": 64, "sub_size": 30, "tag_size": 30,
        "feather_h": 720, "gap_feather_title": 36,
        "offset_sub": 94, "offset_tag": 158,
        "tracking_title": 8, "tracking_sub": 16,
        "start_y": 160, "bg_color": BG_CREAM, "dark_mode": False,
    },
    {
        "name": "instagram-post-portrait-dark",
        "width": 1080, "height": 1350,
        "title_size": 64, "sub_size": 30, "tag_size": 30,
        "feather_h": 720, "gap_feather_title": 36,
        "offset_sub": 94, "offset_tag": 158,
        "tracking_title": 8, "tracking_sub": 16,
        "start_y": 160, "bg_color": BG_DARK, "dark_mode": True,
    },
    {
        "name": "instagram-post-square",
        "width": 1080, "height": 1080,
        "title_size": 54, "sub_size": 26, "tag_size": 26,
        "feather_h": 560, "gap_feather_title": 28,
        "offset_sub": 80, "offset_tag": 134,
        "tracking_title": 6, "tracking_sub": 14,
        "start_y": 130, "bg_color": BG_CREAM, "dark_mode": False,
    },
    {
        "name": "instagram-story",
        "width": 1080, "height": 1920,
        "title_size": 68, "sub_size": 32, "tag_size": 32,
        "feather_h": 840, "gap_feather_title": 44,
        "offset_sub": 100, "offset_tag": 168,
        "tracking_title": 8, "tracking_sub": 16,
        "start_y": 380, "bg_color": BG_CREAM, "dark_mode": False,
    },
    {
        "name": "social-preview-og",
        "width": 1200, "height": 630,
        "title_size": 44, "sub_size": 20, "tag_size": 22,
        "feather_h": 320, "gap_feather_title": 18,
        "offset_sub": 66, "offset_tag": 112,
        "tracking_title": 5, "tracking_sub": 13,
        "start_y": 65, "bg_color": BG_CREAM, "dark_mode": False,
    },
]

def main():
    parser = argparse.ArgumentParser(description="Generate social media images for Yellow Wing Roasters.")
    parser.add_argument("--feather", default=None, help="Path to custom feather RGBA PNG.")
    parser.add_argument("--output-dir", default=OUTPUT_DIR, help="Output directory (default: images/social).")
    parser.add_argument("--bw", action="store_true", help="Render feather in grayscale and text in black/ink.")
    args = parser.parse_args()

    out_root = args.output_dir
    cropped_dir = os.path.join(out_root, "cropped")
    cropped_trans_dir = os.path.join(out_root, "cropped-transparent")
    os.makedirs(out_root, exist_ok=True)
    os.makedirs(cropped_dir, exist_ok=True)
    os.makedirs(cropped_trans_dir, exist_ok=True)

    feather = get_feather_source(args.feather)
    print(f"Generating social media images using feather ({feather.width}x{feather.height}) -> {out_root}/...")

    create_avatar(feather, BG_CREAM, os.path.join(out_root, "instagram-avatar-cream.png"))
    create_avatar(feather, BG_DARK, os.path.join(out_root, "instagram-avatar-dark.png"))
    create_avatar(feather, BG_CREAM, os.path.join(cropped_dir, "instagram-avatar-cream.png"), crop_tight=True)
    create_avatar(feather, BG_DARK, os.path.join(cropped_dir, "instagram-avatar-dark.png"), crop_tight=True)
    create_avatar(feather, BG_CREAM, os.path.join(cropped_trans_dir, "instagram-avatar.png"), transparent=True, crop_tight=True)

    variants = [
        ("", True, True),
        ("-no-quote", True, False),
        ("-no-feather", False, True),
        ("-no-feather-no-quote", False, False),
    ]
    modes = [
        (out_root, False, False),
        (cropped_dir, False, True),
        (cropped_trans_dir, True, True),
    ]
    bw_suffix = "-bw" if args.bw else ""
    for out_dir, is_transparent, is_cropped in modes:
        for spec in CARD_SPECS:
            for suffix, inc_feather, inc_quote in variants:
                out_path = os.path.join(out_dir, f"{spec['name']}{suffix}{bw_suffix}.png")
                create_social_card(
                    feather,
                    out_path,
                    width=spec["width"],
                    height=spec["height"],
                    title_size=spec["title_size"],
                    sub_size=spec["sub_size"],
                    tag_size=spec["tag_size"],
                    feather_h=spec["feather_h"],
                    gap_feather_title=spec["gap_feather_title"],
                    offset_sub=spec["offset_sub"],
                    offset_tag=spec["offset_tag"],
                    tracking_title=spec["tracking_title"],
                    tracking_sub=spec["tracking_sub"],
                    start_y=spec["start_y"],
                    bg_color=spec["bg_color"],
                    dark_mode=spec["dark_mode"],
                    include_feather=inc_feather,
                    include_quote=inc_quote,
                    transparent=is_transparent,
                    crop_tight=is_cropped,
                    bw=args.bw,
                )

    print(f"\nAll images successfully generated in {out_root}/")

if __name__ == "__main__":
    main()
