"""Builds public/RAJNOVA-Labels-Tags-Catalogue.pdf: cover with logo, photo pages with a RAJNOVA watermark, contact page.
Photos: transparent cut-outs in assets/samples-src and assets/samples-extra (sorted by file name).
Usage: python3 scripts/make-sample-catalogue.py   (needs reportlab, Pillow)"""
import glob, io, os
from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "public", "RAJNOVA-Labels-Tags-Catalogue.pdf")
W, H = A4
PLUM, GOLD, CREAM = HexColor("#4a1f3d"), HexColor("#c9a24a"), (246, 239, 227)
NAME = "RAJNOVA Labels & Tags Co."
logo = ImageReader(os.path.join(ROOT, "public", "brand", "logo-full.png"))
files = sorted(glob.glob(os.path.join(ROOT, "assets", "samples-src", "*.webp"))) + sorted(glob.glob(os.path.join(ROOT, "assets", "samples-extra", "*.webp")))
c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("RAJNOVA Labels & Tags Co. - Sample Catalogue"); c.setAuthor(NAME)

# cover
c.setFillColor(PLUM); c.rect(0, 0, W, H, fill=1, stroke=0)
c.drawImage(logo, (W - 330) / 2, H - 330, width=330, height=330 * 524 / 1000, mask="auto")
c.setFillColor(GOLD); c.setFont("Helvetica-Bold", 26); c.drawCentredString(W / 2, H / 2 - 10, "SAMPLE CATALOGUE")
c.setStrokeColor(GOLD); c.line(W / 2 - 60, H / 2 - 28, W / 2 + 60, H / 2 - 28)
c.setFillColor(white); c.setFont("Helvetica", 12); c.drawCentredString(W / 2, H / 2 - 52, "Woven labels  |  Hang tags  |  Patches  |  Badges")
c.setFont("Helvetica", 11); c.drawCentredString(W / 2, 70, "+91 96255 08434   |   Janakpuri, New Delhi")
c.showPage()

def watermark():
    c.saveState(); c.setFillColor(PLUM); c.setFillAlpha(0.07); c.setFont("Helvetica-Bold", 30)
    c.translate(W / 2, H / 2); c.rotate(30)
    for r in range(-12, 13):
        for k in range(-3, 4):
            c.drawString(k * 330 - (r % 2) * 165 - 150, r * 85, NAME)
    c.restoreState()

COLS, ROWS = 3, 4; per = COLS * ROWS; m = 34; gap = 12
cw = (W - 2 * m - gap * (COLS - 1)) / COLS; ch = (H - 120 - gap * (ROWS - 1)) / ROWS
n = 1
for k in range(0, len(files), per):
    n += 1
    c.setFillColor(HexColor("#fbf7f0")); c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(PLUM); c.rect(0, H - 14, W, 14, fill=1, stroke=0)
    for j, f in enumerate(files[k:k + per]):
        x = m + (j % COLS) * (cw + gap); y = H - 60 - (j // COLS) * (ch + gap) - ch
        c.setFillColor(HexColor("#f6efe3")); c.setStrokeColor(HexColor("#e5d7bd")); c.roundRect(x, y, cw, ch, 8, fill=1, stroke=1)
        im = Image.open(f).convert("RGBA"); im.thumbnail((600, 600))
        flat = Image.new("RGB", im.size, CREAM); flat.paste(im, mask=im.getchannel("A"))
        buf = io.BytesIO(); flat.save(buf, "JPEG", quality=86); buf.seek(0)
        r = min((cw - 22) / flat.width, (ch - 22) / flat.height, 2.2); iw, ih = flat.width * r, flat.height * r
        c.drawImage(ImageReader(buf), x + (cw - iw) / 2, y + (ch - ih) / 2, width=iw, height=ih)
    watermark()
    c.setFillColor(PLUM); c.setFont("Helvetica-Bold", 8.5); c.drawString(m, 28, NAME + "   |   +91 96255 08434"); c.drawRightString(W - m, 28, str(n))
    c.showPage()

# contact
c.setFillColor(PLUM); c.rect(0, 0, W, H, fill=1, stroke=0)
c.drawImage(logo, (W - 300) / 2, H - 330, width=300, height=300 * 524 / 1000, mask="auto")
c.setFillColor(white); c.setFont("Helvetica-Bold", 20); c.drawCentredString(W / 2, H - 400, "Let's create your labels and tags")
c.setFillColor(GOLD); c.setFont("Helvetica", 12)
for i, t in enumerate(["Call / WhatsApp: +91 96255 08434", "Office No. 1, Lower Ground Floor, WZ-13D/3, Opposite Gurudwara,", "Asalatpur Village, Janakpuri, New Delhi 110058", "Instagram: instagram.com/rajnovalabels"]):
    c.drawCentredString(W / 2, H - 440 - i * 22, t)
c.setFillColor(white); c.setFont("Helvetica-Oblique", 9.5); c.drawCentredString(W / 2, 60, "Photographs are samples. Final specifications are confirmed in your quotation.")
c.save(); print("wrote", OUT, len(files), "photos")
