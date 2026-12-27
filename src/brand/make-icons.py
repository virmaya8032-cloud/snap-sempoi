# Snap Sempoi - jana semua ikon daripada logo rasmi (src/brand/logo-sumber.webp)
# Guna: python src/brand/make-icons.py   (perlu Pillow)
# Hasil: src/icons/*.png  (build.js menyalinnya ke public/icons/)
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parent
SRC = HERE / "logo-sumber.webp"
OUT = HERE.parent / "icons"
OUT.mkdir(exist_ok=True)

DARK = (5, 11, 24, 255)        # latar gelap logo (#050B18)

logo = Image.open(SRC).convert("RGBA")
logo = logo.crop(logo.getchannel("A").getbbox())          # potong ikut sempadan
side = max(logo.size)
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(logo, ((side - logo.width) // 2, (side - logo.height) // 2), logo)


def fit(size, scale=1.0):
    n = max(1, round(size * scale))
    return sq.resize((n, n), Image.LANCZOS)


def transparent(size, name):
    fit(size).save(OUT / name, optimize=True)


def solid(size, name, scale=0.94):
    base = Image.new("RGBA", (size, size), DARK)
    im = fit(size, scale)
    off = (size - im.width) // 2
    base.alpha_composite(im, (off, off))
    base.convert("RGB").save(OUT / name, optimize=True)


transparent(32, "favicon-32.png")
transparent(64, "favicon-64.png")
transparent(192, "logo-192.png")
transparent(512, "logo-512.png")
solid(180, "apple-touch-icon.png")
solid(192, "icon-192.png")
solid(512, "icon-512.png")
solid(512, "maskable-512.png", 0.80)

# Imej kongsi (Open Graph) 1200x630: latar gelap + cahaya biru, logo di tengah
W, H = 1200, 630
og = Image.new("RGBA", (W, H), DARK)
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse((W / 2 - 420, H / 2 - 300, W / 2 + 420, H / 2 + 300), fill=(0, 110, 230, 120))
og.alpha_composite(glow.filter(ImageFilter.GaussianBlur(120)))
im = fit(520)
og.alpha_composite(im, ((W - im.width) // 2, (H - im.height) // 2))
og.convert("RGB").save(OUT / "og-image.png", optimize=True)

print("Ikon dijana dalam", OUT)
