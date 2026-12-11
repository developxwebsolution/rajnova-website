"""Builds public/RAJNOVA-Labels-Tags-Catalogue.pdf from the product data on the site.
Usage: python3 scripts/make-catalogue.py products.json
Export products.json with:
  node --experimental-strip-types -e "import('./lib/products.ts').then(m=>require('fs').writeFileSync('products.json',JSON.stringify(m.products.filter(p=>p.status==='listed'))))"
Needs: pip install reportlab
"""
import io, json, os, sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, Frame
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader

PLUM, DEEP, GOLD, INK, MUTED = HexColor("#462338"), HexColor("#2f1626"), HexColor("#D1AE6C"), HexColor("#2b1a25"), HexColor("#6e5d68")
W, H = A4
data = json.load(open(sys.argv[1]))
out = "public/RAJNOVA-Labels-Tags-Catalogue.pdf"
c = canvas.Canvas(out, pagesize=A4)
c.setTitle("RAJNOVA Labels & Tags Co. Catalogue"); c.setAuthor("RAJNOVA Labels & Tags Co."); c.setSubject("Custom woven labels, printed labels, wash care labels, hang tags")
logo = ImageReader("public/brand/logo-full.png")
S = lambda **k: ParagraphStyle("s", fontName=k.pop("f", "Helvetica"), **k)
body = S(fontSize=10, leading=14.5, textColor=INK); small = S(fontSize=9, leading=12.5, textColor=MUTED)

def footer(n):
    c.setFillColor(MUTED); c.setFont("Helvetica", 8)
    c.drawString(40, 28, "RAJNOVA Labels & Tags Co.  |  +91 96255 08434  |  Janakpuri, New Delhi 110058")
    c.drawRightString(W - 40, 28, str(n))

# Cover
c.setFillColor(PLUM); c.rect(0, 0, W, H, fill=1, stroke=0)
c.setStrokeColor(GOLD); c.setLineWidth(1); c.rect(30, 30, W - 60, H - 60, fill=0)
c.setDash(4, 4); c.rect(40, 40, W - 80, H - 80, fill=0); c.setDash()
lw = 330; c.drawImage(logo, (W - lw) / 2, 440, width=lw, height=lw * 524 / 1000, mask="auto")
c.setFillColor(white); c.setFont("Helvetica-Bold", 22); c.drawCentredString(W / 2, 380, "PRODUCT CATALOGUE")
c.setFillColor(GOLD); c.setFont("Helvetica", 11); c.drawCentredString(W / 2, 356, "Custom woven labels  |  Printed labels  |  Wash care labels  |  Hang tags")
c.setFillColor(white); c.setFont("Helvetica", 10)
c.drawCentredString(W / 2, 110, "Office No. 1, Lower Ground Floor, WZ-13D/3, Opposite Gurudwara,")
c.drawCentredString(W / 2, 94, "Asalatpur Village, Janakpuri, New Delhi 110058")
c.drawCentredString(W / 2, 74, "Call / WhatsApp +91 96255 08434")
c.showPage()

# Overview
n = 2
c.setFillColor(PLUM); c.rect(0, H - 90, W, 90, fill=1, stroke=0)
c.setFillColor(white); c.setFont("Helvetica-Bold", 20); c.drawString(40, H - 56, "What we make")
y = H - 130
for p in data:
    c.setFillColor(GOLD); c.circle(48, y + 4, 3, fill=1, stroke=0)
    c.setFillColor(PLUM); c.setFont("Helvetica-Bold", 11); c.drawString(60, y, p["name"])
    para = Paragraph(p["card"], small); w, h = para.wrap(W - 220, 40); para.drawOn(c, 200, y - h + 11)
    y -= max(26, h + 12)
y -= 16
fr = Frame(40, 70, W - 80, y - 70, showBoundary=0)
fr.addFromList([Paragraph("<b>How an order works</b><br/>1. Share your requirements: product, quantity, size, artwork and city.<br/>2. We discuss material, layout and colours with you.<br/>3. You approve the design.<br/>4. Production and fulfilment follow on the agreed terms.<br/><br/>Prices are quoted per enquiry because they depend on type, size, material and quantity. Minimum quantity depends on the product and specification; please contact us for details. Thread comes in fixed shades, so colours are matched as closely as possible and confirmed in the approval proof.", body)], c)
footer(n); c.showPage()

# One block per product, three per page
def block(p, top):
    c.setFillColor(PLUM); c.rect(40, top - 26, W - 80, 26, fill=1, stroke=0)
    c.setFillColor(white); c.setFont("Helvetica-Bold", 12); c.drawString(50, top - 18, p["name"])
    cols = [("Applications", p["applications"]), ("Customisation", p["options"]), ("Benefits", p["benefits"])]
    cw = (W - 80 - 20) / 3; x = 40
    intro = Paragraph(p["intro"][0], body); w, h = intro.wrap(W - 80, 100); intro.drawOn(c, 40, top - 36 - h)
    ty = top - 36 - h - 10; low = ty
    for title, items in cols:
        c.setFillColor(HexColor("#7d5f22")); c.setFont("Helvetica-Bold", 9.5); c.drawString(x, ty - 8, title.upper())
        yy = ty - 22
        for it in items:
            pr = Paragraph("&bull; " + it, small); w2, h2 = pr.wrap(cw - 6, 80); pr.drawOn(c, x, yy - h2 + 9); yy -= h2 + 3
        low = min(low, yy); x += cw + 10
    return low

pages, i = [], 0
while i < len(data):
    n += 1
    c.setFillColor(PLUM); c.rect(0, H - 14, W, 14, fill=1, stroke=0)
    top = H - 50
    for p in data[i:i + 3]:
        low = block(p, top); top = low - 28
    footer(n); c.showPage(); i += 3

# Sample photo pages (from public/samples, generated from the sample book)
import re
from PIL import Image
from reportlab.lib.utils import ImageReader
src = open(os.path.join(os.path.dirname(__file__), "..", "lib", "samples.ts")).read()
titles = {"woven": "Woven labels", "fold": "Centre-fold woven labels", "leather": "Leather patch labels", "badge": "Woven badges"}
items = re.findall(r'slug: "([^"]+)", group: "([^"]+)"', src)
for gid, gtitle in titles.items():
    slugs = [sl for sl, g in items if g == gid]
    for k in range(0, len(slugs), 6):
        chunk = slugs[k:k + 6]; n += 1
        c.setFillColor(PLUM); c.rect(0, H - 14, W, 14, fill=1, stroke=0)
        c.setFillColor(PLUM); c.setFont("Helvetica-Bold", 20); c.drawString(40, H - 60, gtitle + (" (continued)" if k else ""))
        c.setFillColor(HexColor("#7d5f22")); c.setFont("Helvetica", 10); c.drawString(40, H - 78, "Sample photographs. Final details are confirmed in your quotation.")
        rows = (len(chunk) + 1) // 2; gap = 16; cw2 = (W - 80 - gap) / 2; rh = min(230, (H - 150 - gap * (rows - 1)) / rows)
        for j, sl in enumerate(chunk):
            cx = 40 + (j % 2) * (cw2 + gap); cy = H - 100 - (j // 2) * (rh + gap) - rh
            c.setFillColor(HexColor("#f6efe3")); c.setStrokeColor(HexColor("#e2d3b8")); c.roundRect(cx, cy, cw2, rh, 8, fill=1, stroke=1)
            im = Image.open(os.path.join(os.path.dirname(__file__), "..", "public", "samples", sl + ".webp")).convert("RGB")  # already watermarked (scripts/watermark-samples.py)
            im.thumbnail((700, 700))  # embedded as JPEG, keeps the PDF small
            buf = io.BytesIO(); im.save(buf, "JPEG", quality=85); buf.seek(0)
            r = min((cw2 - 40) / im.width, (rh - 40) / im.height); iw, ih = im.width * r, im.height * r
            c.drawImage(ImageReader(buf), cx + (cw2 - iw) / 2, cy + (rh - ih) / 2, width=iw, height=ih)
        footer(n); c.showPage()

# Contact
n += 1
c.setFillColor(PLUM); c.rect(0, 0, W, H, fill=1, stroke=0)
c.drawImage(logo, (W - 260) / 2, H - 330, width=260, height=260 * 524 / 1000, mask="auto")
c.setFillColor(white); c.setFont("Helvetica-Bold", 20); c.drawCentredString(W / 2, H - 400, "Let's create your labels and tags")
c.setFillColor(GOLD); c.setFont("Helvetica", 12)
for k, t in enumerate(["Call / WhatsApp: +91 96255 08434", "Office No. 1, Lower Ground Floor, WZ-13D/3, Opposite Gurudwara,", "Asalatpur Village, Janakpuri, New Delhi 110058", "Please call before visiting", "Instagram: instagram.com/rajnovalabels"]):
    c.drawCentredString(W / 2, H - 440 - k * 22, t)
c.setFillColor(white); c.setFont("Helvetica-Oblique", 10)
c.drawCentredString(W / 2, 70, "Photographs, illustrations and descriptions are indicative. Final specifications are confirmed in your quotation and approval proof.")
c.save(); print("wrote", out)
