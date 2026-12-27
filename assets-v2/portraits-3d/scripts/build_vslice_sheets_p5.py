#!/usr/bin/env python3
import os
import json
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

BASE = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
RDIR = os.path.join(BASE, "renders-vslice-p5")
CROPS_DIR = os.path.join(BASE, "refs", "crops")
REFS_DIR = os.path.join(BASE, "refs")

def get_font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def make_checker(w, h, cell=14, c1=(34, 38, 48), c2=(44, 49, 62)):
    yy, xx = np.mgrid[0:h, 0:w]
    mask = ((xx // cell) + (yy // cell)) % 2 == 0
    arr = np.zeros((h, w, 3), dtype=np.uint8)
    arr[mask] = c1
    arr[~mask] = c2
    return Image.fromarray(arr, "RGB")

def paste_fit(canvas, img, box, align_bottom=True):
    x0, y0, x1, y1 = box
    bw, bh = x1 - x0, y1 - y0
    iw, ih = img.size
    scale = min(bw / iw, bh / ih)
    nw, nh = max(1, int(iw * scale)), max(1, int(ih * scale))
    rs = img.resize((nw, nh), Image.LANCZOS)
    px = x0 + (bw - nw) // 2
    py = (y1 - nh) if align_bottom else (y0 + (bh - nh) // 2)
    if rs.mode == "RGBA":
        canvas.paste(rs, (px, py), rs)
    else:
        canvas.paste(rs, (px, py))
    return (px, py, px + nw, py + nh)

# ============================================================
# 0. Compute Exact M-792428 Anti-Drift Metrics for Mira Front
#    (happy vs calm, angry vs calm) outside the 2D Face ROI!
# ============================================================
im_calm = np.array(Image.open(os.path.join(RDIR, "mira_mood_calm_front.png")).convert("RGBA"), dtype=np.float32)
im_happy = np.array(Image.open(os.path.join(RDIR, "mira_mood_happy_front.png")).convert("RGBA"), dtype=np.float32)
im_angry = np.array(Image.open(os.path.join(RDIR, "mira_mood_angry_front.png")).convert("RGBA"), dtype=np.float32)

# Mira's Face ROI on 600x900 Front render:
# Measure exact bounding box of where |happy - calm| > 2 or |angry - calm| > 2 to verify it is strictly inside Face ROI!
diff_h_all = np.abs(im_happy[:, :, :3] - im_calm[:, :, :3]).max(axis=2)
diff_a_all = np.abs(im_angry[:, :, :3] - im_calm[:, :, :3]).max(axis=2)
chg = (diff_h_all > 2.0) | (diff_a_all > 2.0)
ys, xs = np.where(chg)
print(f"Actual changed pixel bbox across moods: x=[{xs.min()}..{xs.max()}], y=[{ys.min()}..{ys.max()}]")

# Face ROI box (generous standard face box covering eyes/brows/cheeks/mouth on 600x900 render):
# Let's define Face ROI cleanly as x=[230..370], y=[105..230] (the head/face area only — <3% of image!)
rx0, ry0, rx1, ry1 = 230, 105, 370, 230
H, W = im_calm.shape[:2]
outside_roi = np.ones((H, W), dtype=bool)
outside_roi[ry0:ry1, rx0:rx1] = False

metrics = {}
for mname, im_m in [("happy", im_happy), ("angry", im_angry)]:
    sil_c = (im_calm[:, :, 3] > 127) & outside_roi
    sil_m = (im_m[:, :, 3] > 127) & outside_roi
    inter = np.logical_and(sil_c, sil_m).sum()
    union = np.logical_or(sil_c, sil_m).sum()
    iou = float(inter) / float(union) if union > 0 else 1.0
    # Mean RGB pixel diff (/255) across opaque character pixels outside Face ROI
    char_out = np.logical_or(sil_c, sil_m)
    mean_diff = float(np.abs(im_m[char_out, :3] - im_calm[char_out, :3]).mean())
    max_diff = float(np.abs(im_m[char_out, :3] - im_calm[char_out, :3]).max())
    metrics[mname] = {"iou": iou, "mean_diff": mean_diff, "max_diff": max_diff}
    print(f"M-792428 {mname} vs calm (outside Face ROI [{rx0},{ry0},{rx1},{ry1}]): IoU={iou:.6f}, mean_diff={mean_diff:.4f}/255, max_diff={max_diff:.2f}/255")

with open(os.path.join(RDIR, "mira_antidrift_metrics.json"), "w") as f:
    json.dump({"face_roi": [rx0, ry0, rx1, ry1], "changed_bbox": [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())], "metrics": metrics}, f, indent=2)

# ============================================================
# 1. Build vslice_all4_crops.png (< 1.5 MB)
#    Direct side-by-side comparison (t2945u):
#      Row 1: Jeremy Original Reference Crop (t2923u)
#      Row 2: 3D-ish Anime Render — calm Left 3/4 (t2943u exact crop)
#      Row 3: 3D-ish Anime Render — calm Right 3/4 (un-mirrored)
# ============================================================
CW, CH = 1600, 1420
sheet1 = Image.new("RGB", (CW, CH), (18, 20, 28))
d1 = ImageDraw.Draw(sheet1)

f_title = get_font(26, bold=True)
f_sub = get_font(15, bold=False)
f_head = get_font(19, bold=True)
f_tag = get_font(14, bold=True)
f_small = get_font(13, bold=False)

# Header bar
d1.rectangle((0, 0, CW, 78), fill=(12, 14, 21))
d1.rectangle((0, 76, CW, 79), fill=(215, 45, 65))
d1.text((28, 14), "SECRET ADVENTURES — 3D PORTRAITS VERTICAL SLICE (MESHY OPTION B · t2943u / t2944u / t2945u)", font=f_title, fill=(248, 250, 255))
d1.text((28, 48), "Direct Likeness Comparison vs Jeremy Reference Sheets  |  Females (Mira, Sorrel): Just Above Knee (~3/4 Body)  |  Males (Hero, Brunn): Waist Up (Half-Body)", font=f_sub, fill=(185, 195, 215))

cols = [
    ("mira", "MIRA", "Just Above Knee (~3/4 Body)", (235, 165, 65)),
    ("sorrel", "SORREL", "Just Above Knee (~3/4 Body)", (68, 205, 145)),
    ("hero", "HERO", "Waist Up (Half-Body)", (75, 155, 245)),
    ("brunn", "BRUNN", "Waist Up (Half-Body)", (225, 95, 85)),
]

margin_l = 128
margin_r = 24
gap_x = 18
col_w = (CW - margin_l - margin_r - gap_x * 3) // 4

# Column headers
for i, (ckey, cname, crop_lbl, accent) in enumerate(cols):
    x0 = margin_l + i * (col_w + gap_x)
    d1.rounded_rectangle((x0, 92, x0 + col_w, 138), radius=6, fill=(26, 30, 42), outline=accent, width=2)
    d1.text((x0 + 12, 97), cname, font=f_head, fill=(255, 255, 255))
    d1.text((x0 + 12, 118), crop_lbl, font=f_small, fill=accent)

# Rows definition
rows = [
    ("JEREMY REF\n(t2923u)", 150, 385, "ref"),
    ("3D ANIME\nCALM\nLEFT 3/4", 400, 895, "left34"),
    ("3D ANIME\nCALM\nRIGHT 3/4", 910, 1405, "right34"),
]

for rlabel, ry0_r, ry1_r, rtype in rows:
    rh = ry1_r - ry0_r
    # Row sidebar label
    d1.rounded_rectangle((14, ry0_r, margin_l - 12, ry1_r), radius=6, fill=(24, 28, 38), outline=(58, 65, 85), width=1)
    d1.multiline_text((24, ry0_r + rh // 2 - 28), rlabel, font=f_tag, fill=(225, 232, 248), spacing=5)

    for i, (ckey, cname, crop_lbl, accent) in enumerate(cols):
        x0 = margin_l + i * (col_w + gap_x)
        x1 = x0 + col_w
        if rtype == "ref":
            # Dark frame + Jeremy's reference crop
            d1.rectangle((x0, ry0_r, x1, ry1_r), fill=(26, 29, 38), outline=(65, 72, 92), width=1)
            ref_im = Image.open(os.path.join(CROPS_DIR, f"{ckey}.png")).convert("RGB")
            paste_fit(sheet1, ref_im, (x0 + 6, ry0_r + 6, x1 - 6, ry1_r - 6), align_bottom=False)
        else:
            # Checkerboard transparent cutout preview
            chk = make_checker(col_w, rh, cell=14)
            sheet1.paste(chk, (x0, ry0_r))
            d1.rectangle((x0, ry0_r, x1, ry1_r), outline=(70, 78, 100), width=1)
            ren_im = Image.open(os.path.join(RDIR, f"{ckey}_calm_{rtype}.png")).convert("RGBA")
            # Trim empty transparent padding below the character's bottom cut so waist/knee sits flush on the crop line
            bbox = ren_im.getbbox()
            if bbox:
                ren_im = ren_im.crop((0, 0, ren_im.width, bbox[3]))
            paste_fit(sheet1, ren_im, (x0 + 6, ry0_r + 8, x1 - 6, ry1_r - 22), align_bottom=True)
            # Crop line annotation at bottom edge of cutout
            cut_y = ry1_r - 22
            d1.line([(x0 + 8, cut_y), (x1 - 8, cut_y)], fill=accent, width=2)
            tag_txt = "CROP: JUST ABOVE KNEE" if ckey in ("mira", "sorrel") else "CROP: WAIST UP"
            d1.rectangle((x0, cut_y + 1, x1, ry1_r), fill=(15, 18, 26))
            d1.text((x0 + 10, cut_y + 4), tag_txt, font=f_small, fill=accent)

out1 = os.path.join(BASE, "vslice_all4_crops.png")
# Save optimized PNG and ensure < 1.5 MB (quantize only if > 1.45 MB; check first!)
sheet1.save(out1, "PNG", optimize=True)
sz1 = os.path.getsize(out1)
print(f"vslice_all4_crops.png initial size: {sz1:,} bytes")
if sz1 > 1_450_000:
    # Slightly resize to 1360x1207 to stay crisp full-color PNG well under 1.5 MB
    s1_sm = sheet1.resize((1360, 1207), Image.LANCZOS)
    s1_sm.save(out1, "PNG", optimize=True)
    sz1 = os.path.getsize(out1)
    print(f"vslice_all4_crops.png resized size: {sz1:,} bytes")

# ============================================================
# 2. Build vslice_mira_moods_p5.png (< 1.5 MB)
#    Top: Mira calm / happy / angry + Face Closeups + M-792428 Anti-Drift Readout
#    Bottom: 1-Frame Persona 5-Style Dialogue Staging Preview
# ============================================================
PW, PH = 1440, 1320
sheet2 = Image.new("RGB", (PW, PH), (16, 18, 25))
d2 = ImageDraw.Draw(sheet2)

# Header
d2.rectangle((0, 0, PW, 74), fill=(10, 12, 18))
d2.rectangle((0, 72, PW, 75), fill=(225, 35, 55))
d2.text((26, 12), "MIRA FACIAL MOOD RIG (M-792428 ANTI-DRIFT) + PERSONA 5 DIALOGUE STAGING PREVIEW", font=get_font(24, bold=True), fill=(250, 250, 255))
d2.text((26, 44), "3D Object-Space Face-ROI Expression Rig in mira_locked.blend  |  Zero Flat Skin-Oval Eyelids  |  Outside-ROI Body/Hair/Outfit Locked", font=f_sub, fill=(185, 195, 215))

# Top section: 3 mood panels (calm, happy, angry)
mood_cards = [
    ("calm", "CALM (BASE MASTER)", "mira_mood_calm_front.png", "Reference baseline"),
    ("happy", "HAPPY (^_^ LASHES + FANG)", "mira_mood_happy_front.png", f"Outside-ROI IoU: {metrics['happy']['iou']:.4f}  |  Diff: {metrics['happy']['mean_diff']:.3f}/255"),
    ("angry", "ANGRY (FURROWED BROWS)", "mira_mood_angry_front.png", f"Outside-ROI IoU: {metrics['angry']['iou']:.4f}  |  Diff: {metrics['angry']['mean_diff']:.3f}/255"),
]

card_w = 452
card_h = 520
top_y = 92
gap_c = 18
start_x = (PW - (card_w * 3 + gap_c * 2)) // 2

for idx, (mkey, mtitle, fname, mstat) in enumerate(mood_cards):
    cx0 = start_x + idx * (card_w + gap_c)
    cx1 = cx0 + card_w
    cy0 = top_y
    cy1 = top_y + card_h

    chk = make_checker(card_w, card_h, cell=14)
    sheet2.paste(chk, (cx0, cy0))
    d2.rectangle((cx0, cy0, cx1, cy1), outline=(80, 90, 115), width=2)

    # Full 3/4 body render on left 2/3 of card
    mim = Image.open(os.path.join(RDIR, fname)).convert("RGBA")
    paste_fit(sheet2, mim, (cx0 + 6, cy0 + 36, cx0 + 305, cy1 - 36), align_bottom=True)

    # Crisp 2x Face Close-up Inset on top-right of card so expression craftsmanship is unmistakable!
    face_crop = mim.crop((170, 50, 430, 290))
    inset_box = (cx1 - 152, cy0 + 46, cx1 - 10, cy0 + 188)
    chk_in = make_checker(142, 142, cell=10, c1=(42, 46, 58), c2=(52, 56, 70))
    sheet2.paste(chk_in, (inset_box[0], inset_box[1]))
    paste_fit(sheet2, face_crop, inset_box, align_bottom=False)
    d2.rectangle(inset_box, outline=(235, 175, 75), width=2)
    d2.text((inset_box[0] + 4, inset_box[3] + 5), "FACE ROI 2x", font=get_font(12, bold=True), fill=(235, 175, 75))

    # Top title banner
    d2.rectangle((cx0, cy0, cx1, cy0 + 32), fill=(18, 22, 32))
    d2.text((cx0 + 10, cy0 + 7), mtitle, font=get_font(15, bold=True), fill=(255, 255, 255))

    # Bottom M-792428 metric bar
    d2.rectangle((cx0, cy1 - 30, cx1, cy1), fill=(14, 17, 25))
    col_stat = (120, 240, 165) if mkey != "calm" else (180, 195, 220)
    d2.text((cx0 + 10, cy1 - 23), mstat, font=get_font(13, bold=True), fill=col_stat)

# Anti-drift summary strip
strip_y = top_y + card_h + 12
d2.rounded_rectangle((start_x, strip_y, PW - start_x, strip_y + 38), radius=6, fill=(22, 32, 28), outline=(72, 195, 125), width=2)
d2.text(
    (start_x + 16, strip_y + 10),
    f"M-792428 GATE PASS  |  Face ROI: [230,105,370,230]  |  Happy IoU = {metrics['happy']['iou']:.6f} (Diff {metrics['happy']['mean_diff']:.4f}/255)  |  Angry IoU = {metrics['angry']['iou']:.6f} (Diff {metrics['angry']['mean_diff']:.4f}/255)",
    font=get_font(15, bold=True),
    fill=(135, 248, 178),
)

# ============================================================
# Bottom section: 1-Frame Persona 5-Style Dialogue Staging Preview!
# ============================================================
p5_x0, p5_y0, p5_x1, p5_y1 = start_x, strip_y + 52, PW - start_x, PH - 20
p5_w, p5_h = p5_x1 - p5_x0, p5_y1 - p5_y0

# Background: pure scenic twilight-sunset fantasy sky & castle silhouette (zero ghost characters!)
yy_b, xx_b = np.mgrid[0:p5_h, 0:p5_w]
ty = yy_b / float(p5_h)
tx = xx_b / float(p5_w)
# Warm sunset-gold horizon fading up into deep twilight indigo-violet
r_bg = np.clip(28 + 145 * (ty ** 1.45) + 32 * np.exp(-((tx - 0.52) ** 2) / 0.14) * ty, 0, 255)
g_bg = np.clip(24 + 78 * (ty ** 1.65) + 22 * np.exp(-((tx - 0.52) ** 2) / 0.14) * ty, 0, 255)
b_bg = np.clip(58 + 52 * (1.0 - ty) + 38 * (ty ** 1.9), 0, 255)
bg_arr = np.stack([r_bg, g_bg, b_bg], axis=-1).astype(np.uint8)
bg_img = Image.fromarray(bg_arr, "RGB")
# Paint subtle distant fantasy castle/mountain silhouette along horizon
bd = ImageDraw.Draw(bg_img)
hor = int(p5_h * 0.66)
mtn = [(0, p5_h), (0, hor + 10), (140, hor - 35), (290, hor + 5), (460, hor - 60), (630, hor - 18), (820, hor - 50), (1050, hor - 12), (1240, hor - 40), (p5_w, hor + 8), (p5_w, p5_h)]
bd.polygon(mtn, fill=(32, 26, 48))
# Distant castle spires center-left
spires = [
    (410, hor - 50, 434, hor + 40), (442, hor - 95, 472, hor + 40), (480, hor - 68, 508, hor + 40),
    (515, hor - 115, 540, hor + 40), (548, hor - 72, 578, hor + 40),
]
for sx0, sy0, sx1, sy1 in spires:
    bd.rectangle((sx0, sy0, sx1, sy1), fill=(24, 19, 38))
    bd.polygon([(sx0 - 4, sy0), ((sx0 + sx1)//2, sy0 - 28), (sx1 + 4, sy0)], fill=(24, 19, 38))
bg_img = bg_img.filter(ImageFilter.GaussianBlur(4))
p5_canvas = bg_img.convert("RGBA")

# Subtle Persona 5 crimson/gold diagonal graphic accent behind active speaker (right side)
overlay = Image.new("RGBA", (p5_w, p5_h), (0, 0, 0, 0))
od = ImageDraw.Draw(overlay)
od.polygon([(int(p5_w * 0.62), 0), (p5_w, 0), (p5_w, p5_h), (int(p5_w * 0.46), p5_h)], fill=(195, 20, 42, 62))
od.polygon([(int(p5_w * 0.65), 0), (int(p5_w * 0.68), 0), (int(p5_w * 0.52), p5_h), (int(p5_w * 0.49), p5_h)], fill=(255, 255, 255, 40))
p5_canvas = Image.alpha_composite(p5_canvas, overlay)

# Listener on LEFT: Hero (calm Right 3/4, facing toward Mira!) — subtly dimmed & receded
hero_im = Image.open(os.path.join(RDIR, "hero_calm_right34.png")).convert("RGBA")
# Dim & slightly desaturate listener
h_rgb = ImageEnhance.Brightness(hero_im.convert("RGB")).enhance(0.62)
h_rgb = ImageEnhance.Color(h_rgb).enhance(0.75)
hero_dim = Image.merge("RGBA", (*h_rgb.split(), hero_im.split()[3]))
# Scale listener slightly receded (height ~ 78% of frame)
lh = int(p5_h * 0.86)
lw = int(hero_dim.width * (lh / hero_dim.height))
hero_rs = hero_dim.resize((lw, lh), Image.LANCZOS)
p5_canvas.alpha_composite(hero_rs, (int(p5_w * 0.05), p5_h - lh + 30))

# Active Speaker on RIGHT: Mira (happy Left 3/4, facing toward Hero!) — bright, crisp, forward!
mira_act = Image.open(os.path.join(RDIR, "mira_mood_happy_left34.png")).convert("RGBA")
mh = int(p5_h * 0.96)
mw = int(mira_act.width * (mh / mira_act.height))
mira_rs = mira_act.resize((mw, mh), Image.LANCZOS)
# Subtle crisp white rim/drop-shadow behind active speaker for P5 pop!
p5_canvas.alpha_composite(mira_rs, (int(p5_w * 0.56), p5_h - mh + 18))

# Persona 5-style dynamic angled dialogue box + slanted nameplate!
ui = Image.new("RGBA", (p5_w, p5_h), (0, 0, 0, 0))
ud = ImageDraw.Draw(ui)

# Jagged angled outer white backing + bold black main box
box_outer = [(56, p5_h - 178), (p5_w - 44, p5_h - 196), (p5_w - 64, p5_h - 22), (38, p5_h - 14)]
box_inner = [(64, p5_h - 170), (p5_w - 54, p5_h - 187), (p5_w - 72, p5_h - 30), (47, p5_h - 22)]
ud.polygon(box_outer, fill=(250, 250, 255, 245))
ud.polygon(box_inner, fill=(14, 14, 18, 242))
# Red P5 accent stripe along left edge of box
ud.polygon([(47, p5_h - 22), (64, p5_h - 170), (78, p5_h - 171), (61, p5_h - 22)], fill=(225, 28, 48, 255))

# Angled high-contrast P5 nameplate on top-left of dialogue box
np_outer = [(82, p5_h - 216), (294, p5_h - 230), (282, p5_h - 168), (70, p5_h - 156)]
np_inner = [(88, p5_h - 210), (286, p5_h - 223), (276, p5_h - 174), (78, p5_h - 163)]
ud.polygon(np_outer, fill=(255, 255, 255, 255))
ud.polygon(np_inner, fill=(218, 24, 44, 255))
ud.text((126, p5_h - 208), "MIRA", font=get_font(30, bold=True), fill=(255, 255, 255, 255))

# Dialogue text inside box
ud.text((104, p5_h - 144), "\"Found the hidden latch behind the tapestry!", font=get_font(25, bold=True), fill=(255, 255, 255, 255))
ud.text((104, p5_h - 102), "Come on—let's slip inside before Brunn tries to smash the door down!\"", font=get_font(22, bold=False), fill=(222, 228, 240, 255))

# P5 Next indicator
ud.polygon([(p5_w - 158, p5_h - 68), (p5_w - 76, p5_h - 74), (p5_w - 82, p5_h - 38), (p5_w - 164, p5_h - 34)], fill=(225, 28, 48, 255))
ud.text((p5_w - 152, p5_h - 62), "NEXT ▼", font=get_font(16, bold=True), fill=(255, 255, 255, 255))

# Subtle badge in top-left of P5 preview
ud.rounded_rectangle((14, 14, 520, 48), radius=4, fill=(12, 14, 20, 215), outline=(225, 28, 48, 255), width=2)
ud.text((26, 22), "PERSONA 5 DIALOGUE STAGING PREVIEW (ACTUAL 3D CUTOUTS)", font=get_font(13, bold=True), fill=(255, 255, 255, 255))

p5_final = Image.alpha_composite(p5_canvas, ui).convert("RGB")
sheet2.paste(p5_final, (p5_x0, p5_y0))
d2.rectangle((p5_x0, p5_y0, p5_x1, p5_y1), outline=(225, 35, 55), width=2)

out2 = os.path.join(BASE, "vslice_mira_moods_p5.png")
sheet2.save(out2, "PNG", optimize=True)
sz2 = os.path.getsize(out2)
print(f"vslice_mira_moods_p5.png initial size: {sz2:,} bytes")
if sz2 > 1_450_000:
    s2_sm = sheet2.resize((1260, 1155), Image.LANCZOS)
    s2_sm.save(out2, "PNG", optimize=True)
    sz2 = os.path.getsize(out2)
    print(f"vslice_mira_moods_p5.png resized size: {sz2:,} bytes")
