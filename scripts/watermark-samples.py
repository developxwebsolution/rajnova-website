"""Builds the watermarked gallery images in public/samples from the transparent cut-outs in assets/samples-src.
Usage: python3 scripts/watermark-samples.py   (needs Pillow)"""
import glob, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
SRC, OUT = "assets/samples-src", "public/samples"
TEXT = "RAJNOVA Labels & Tags Co."
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
for f in sorted(glob.glob(SRC + "/*.webp")):
    im = Image.open(f).convert("RGBA"); pad = 56
    W, H = im.width + pad * 2, im.height + pad * 2 + 30
    bg = Image.new("RGBA", (W, H))
    px = bg.load()
    for y in range(H):
        t = y / H
        for x in range(W): px[x, y] = (int(252 - 12 * t), int(248 - 16 * t), int(240 - 26 * t), 255)
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); sh.putalpha(im.getchannel("A").point(lambda a: int(a * .5))); sh = sh.filter(ImageFilter.GaussianBlur(10))
    bg.alpha_composite(sh, (pad + 6, pad + 12)); bg.alpha_composite(im, (pad, pad))
    # faint tiled diagonal watermark across the whole picture
    size = max(18, W // 22); font = ImageFont.truetype(FONT, size)
    tile = Image.new("RGBA", (W * 2, H * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(tile)
    tw = d.textlength(TEXT, font=font) + size * 2
    for row in range(-2, int(H * 2 / (size * 3.2)) + 2):
        for col in range(-2, int(W * 2 / tw) + 2):
            d.text((col * tw + (row % 2) * tw / 2, row * size * 3.2), TEXT, font=font, fill=(90, 38, 70, 46))
    tile = tile.rotate(24, resample=Image.BICUBIC).crop((W // 2, H // 2, W // 2 + W, H // 2 + H))
    bg.alpha_composite(tile)
    # clear signature line at the bottom
    d = ImageDraw.Draw(bg); f2 = ImageFont.truetype(FONT, max(15, W // 30)); w = d.textlength(TEXT, font=f2)
    d.text(((W - w) / 2, H - f2.size - 14), TEXT, font=f2, fill=(90, 38, 70, 190))
    bg.convert("RGB").save(os.path.join(OUT, os.path.basename(f)), quality=86)
print("done")
