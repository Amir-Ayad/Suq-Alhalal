"""Generate Suq-Alhalal raster assets from the approved vector geometry."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PRIMARY = "#4F6C4E"
SUPPORTING = "#7E9B70"
DEEP = "#2C3A26"
SAGE = "#D9E5D5"
SOFT_SAGE = "#B9CCB3"
WHITE = "#FFFFFF"


def font(size: int):
    candidates = [
        "/System/Library/Fonts/Avenir Next.ttc",
        "/System/Library/Fonts/Avenir.ttc",
        "/System/Library/Fonts/SFNSRounded.ttf",
    ]
    for candidate in candidates:
        try:
            # Avenir Next collection index 5 is the upright Medium face.
            index = 5 if candidate.endswith("Avenir Next.ttc") else 0
            return ImageFont.truetype(candidate, size=size, index=index)
        except OSError:
            pass
    return ImageFont.load_default()


def bezier(p0, p1, p2, p3, steps=20):
    points = []
    for i in range(steps + 1):
        t = i / steps
        u = 1 - t
        points.append((
            u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0],
            u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1],
        ))
    return points


def symbol_points():
    pts = [(256, 118)]
    pts += bezier((256,118),(227,118),(204,123),(184,133))[1:]
    pts += bezier((184,133),(159,135),(133,131),(113,119))[1:]
    pts += bezier((113,119),(89,105),(75,84),(74,60))[1:]
    pts += bezier((74,60),(62,69),(56,82),(58,98))[1:]
    pts += bezier((58,98),(62,130),(83,154),(113,168))[1:]
    pts += bezier((113,168),(130,176),(149,179),(169,177))[1:]
    pts += bezier((169,177),(158,207),(153,244),(156,285))[1:]
    pts += bezier((156,285),(160,343),(183,389),(220,417))[1:]
    pts += [(256,442),(292,417)]
    pts += bezier((292,417),(329,389),(352,343),(356,285))[1:]
    pts += bezier((356,285),(359,244),(354,207),(343,177))[1:]
    pts += bezier((343,177),(363,179),(382,176),(399,168))[1:]
    pts += bezier((399,168),(429,154),(450,130),(454,98))[1:]
    pts += bezier((454,98),(456,82),(450,69),(438,60))[1:]
    pts += bezier((438,60),(437,84),(423,105),(399,119))[1:]
    pts += bezier((399,119),(379,131),(353,135),(328,133))[1:]
    pts += bezier((328,133),(308,123),(285,118),(256,118))[1:]
    return pts


def draw_symbol(image, box, color, cutout=None):
    x, y, size = box
    scale = size / 512
    pts = [(x + px*scale, y + py*scale) for px, py in symbol_points()]
    d = ImageDraw.Draw(image)
    d.polygon(pts, fill=color)
    door = [(220,417),(220,289),(256,262),(292,289),(292,417)]
    d.polygon([(x+px*scale,y+py*scale) for px,py in door], fill=cutout or (0,0,0,0))


def icon(size, background, foreground, transparent=False):
    mode = "RGBA"
    bg = (0,0,0,0) if transparent else background
    im = Image.new(mode, (size,size), bg)
    pad = round(size * .18)
    draw_symbol(im, (pad,pad,size-2*pad), foreground, bg)
    return im


def save_icons():
    png_dir = ROOT / "logo" / "png"
    png_dir.mkdir(parents=True, exist_ok=True)
    for size in [16,24,32,48,64,128,256,512,1024]:
        icon(size, (0,0,0,0), PRIMARY, True).save(png_dir / f"icon-primary-{size}.png")
        icon(size, (0,0,0,0), WHITE, True).save(png_dir / f"icon-white-{size}.png")

    app = icon(1024, PRIMARY, WHITE)
    app.save(ROOT / "app-icons" / "app-icon-1024.png")
    app.resize((512,512), Image.Resampling.LANCZOS).save(ROOT / "app-icons" / "app-icon-512.png")
    app.resize((48,48), Image.Resampling.LANCZOS).save(ROOT / "app-icons" / "favicon-48.png")
    app.resize((32,32), Image.Resampling.LANCZOS).save(ROOT / "app-icons" / "favicon-32.png")
    app.resize((16,16), Image.Resampling.LANCZOS).save(ROOT / "app-icons" / "favicon-16.png")

    foreground = icon(1024, (0,0,0,0), WHITE, True)
    foreground.save(ROOT / "app-icons" / "android-adaptive" / "adaptive-icon-foreground.png")

    splash = Image.new("RGBA", (1600,1600), WHITE)
    draw_symbol(splash, (550,550,500), PRIMARY, WHITE)
    splash.save(ROOT / "app-icons" / "splash-logo.png")


def lockup(width, dark=False, sage=False):
    height = round(width * 320 / 1220)
    bg = DEEP if dark else (SAGE if sage else WHITE)
    fg = WHITE if dark else PRIMARY
    im = Image.new("RGBA", (width,height), bg)
    symbol_size = round(height * .84)
    draw_symbol(im, (round(height*.07),round(height*.06),symbol_size), fg, bg)
    label_font = font(round(height*.43))
    ImageDraw.Draw(im).text((round(height*1.06),round(height*.29)), "Suq-Alhalal", font=label_font, fill=fg)
    return im


def save_lockups():
    png_dir = ROOT / "logo" / "png"
    lockup(2440).save(png_dir / "lockup-horizontal-light-2x.png")
    lockup(2440, dark=True).save(png_dir / "lockup-horizontal-dark-2x.png")
    lockup(2440, sage=True).save(png_dir / "lockup-horizontal-sand-2x.png")


def save_tests():
    test_dir = ROOT / "tests"
    test_dir.mkdir(parents=True, exist_ok=True)
    sheet = Image.new("RGB", (1600,1000), WHITE)
    d = ImageDraw.Draw(sheet)
    title = font(52)
    body = font(28)
    d.text((70,50), "Suq-Alhalal logo tests", font=title, fill=PRIMARY)

    cards = [
        (70,150,DEEP,WHITE,"Deep pine"),
        (450,150,WHITE,PRIMARY,"White background"),
        (830,150,SAGE,PRIMARY,"Pale sage"),
        (1210,150,WHITE,DEEP,"Deep one color"),
    ]
    for x,y,bg,fg,label in cards:
        d.rounded_rectangle((x,y,x+320,y+320), radius=18, fill=bg, outline=SOFT_SAGE, width=2)
        draw_symbol(sheet,(x+45,y+35,230),fg,bg)
        d.text((x,y+335),label,font=body,fill=PRIMARY)

    sizes = [16,24,32,48,64]
    d.text((70,560),"Small-size test",font=body,fill=PRIMARY)
    cursor=70
    for size in sizes:
        small=icon(size,(0,0,0,0),PRIMARY,True)
        sheet.paste(small,(cursor,625),small)
        d.text((cursor,705),f"{size}px",font=body,fill=SUPPORTING)
        cursor += 180

    normal=icon(160,WHITE,PRIMARY)
    blurred=normal.filter(ImageFilter.GaussianBlur(7))
    sheet.paste(normal,(1120,590),normal)
    sheet.paste(blurred,(1340,590),blurred)
    d.text((1120,780),"Normal",font=body,fill=PRIMARY)
    d.text((1340,780),"Blur / squint",font=body,fill=PRIMARY)
    sheet.save(test_dir / "logo-test-sheet.png")

    zoom = Image.new("RGB",(1200,700),SAGE)
    draw_symbol(zoom,(250,-20,700),PRIMARY,SAGE)
    zoom.save(test_dir / "zoom-geometry-test.png")


if __name__ == "__main__":
    save_icons()
    save_lockups()
    save_tests()
    print(f"Generated assets in {ROOT}")
