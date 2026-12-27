#!/usr/bin/env python3
import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BASE = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
DIAG = os.path.join(BASE, "renders-vslice-p5", "diag")
DECAL_DIR = os.path.join(BASE, "textures", "mira_moods")
os.makedirs(DECAL_DIR, exist_ok=True)

calm = Image.open(os.path.join(DIAG, "mira_face_ortho_calm.png")).convert("RGBA")
arr = np.array(calm, dtype=np.float32)
H, W = arr.shape[:2]  # 512, 512
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

# Unlit skin albedo in Mira's Image_0 (slightly softer than post-lit ortho so after cel-lighting it matches 1:1!)
# Let's sample Mira's actual skin color from mira_albedo_raw.png (median of warm peach skin pixels)
albedo_raw = np.array(Image.open(os.path.join(DIAG, "mira_albedo_raw.png")).convert("RGB"), dtype=np.float32)
skin_px = albedo_raw[
    (albedo_raw[:, :, 0] > 215) &
    (albedo_raw[:, :, 1] > 160) & (albedo_raw[:, :, 1] < 205) &
    (albedo_raw[:, :, 2] > 130) & (albedo_raw[:, :, 2] < 180)
]
albedo_skin = np.median(skin_px, axis=0) if len(skin_px) > 100 else np.array([248.0, 194.0, 165.0])
albedo_blush = np.clip(albedo_skin * np.array([1.02, 0.89, 0.85]), 0, 255)
print("albedo_skin:", albedo_skin.round(1), "albedo_blush:", albedo_blush.round(1))

# Clean hair mask from calm ortho (strictly keeping bangs & side locks on top, zero inner-eye flecks!)
lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
# Elliptical exclusion around eye sockets, brows, and mouth
excl = np.zeros((H, W), dtype=bool)
for cx, cy, rx, ry in [(114, 162, 95, 62), (398, 162, 95, 62), (120, 72, 62, 24), (392, 72, 62, 24), (256, 340, 68, 38)]:
    excl |= (((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) <= 1.0

# Center hanging bangs strictly between eyes (x in 185..327, y < 220)
center_bangs = (lum < 140) & (xx >= 185) & (xx <= 327) & (yy < 220)
# Side hair strictly outside face cheeks
side_hair = (lum < 130) & ((xx < 26) | (xx > 486) | (yy < 46))
hair_mask = ((lum < 130) & (~excl)) | center_bangs | side_hair
hair_keep = np.array(
    Image.fromarray((hair_mask.astype(np.uint8) * 255), mode="L").filter(ImageFilter.GaussianBlur(1.5)),
    dtype=np.float32,
) / 255.0

skin_bg = np.zeros((H, W, 3), dtype=np.float32)
skin_bg[:, :, :] = albedo_skin[None, None, :]
for cx, cy in [(114.0, 234.0), (398.0, 234.0)]:
    d2 = ((xx - cx) / 76.0) ** 2 + ((yy - cy) / 44.0) ** 2
    w = np.exp(-d2 * 1.4) * 0.55
    for c in range(3):
        skin_bg[:, :, c] = skin_bg[:, :, c] * (1.0 - w) + albedo_blush[c] * w
skin_bg = np.clip(skin_bg, 0, 255)

def draw_thick_curve(draw, pts, widths, color):
    for i in range(len(pts) - 1):
        x0, y0 = pts[i]
        x1, y1 = pts[i + 1]
        w0, w1 = widths[i], widths[i + 1]
        steps = max(4, int(math.hypot(x1 - x0, y1 - y0) * 1.5))
        for s in range(steps + 1):
            t = s / steps
            x = x0 + (x1 - x0) * t
            y = y0 + (y1 - y0) * t
            r = w0 + (w1 - w0) * t
            draw.ellipse((x - r, y - r, x + r, y + r), fill=color)

def eval_quad_bezier(p0, p1, p2, n=44):
    return [
        ((1-i/n)**2*p0[0] + 2*(1-i/n)*(i/n)*p1[0] + (i/n)**2*p2[0],
         (1-i/n)**2*p0[1] + 2*(1-i/n)*(i/n)*p1[1] + (i/n)**2*p2[1])
        for i in range(n + 1)
    ]

SS = 2
lash_col = (40, 22, 16, 255)
brow_col = (64, 34, 24, 250)
crease_col = (158, 98, 78, 165)

# ---- HAPPY ----
happy_alpha = np.zeros((H, W), dtype=np.float32)
for cx, cy, rx, ry in [(112.0, 162.0, 96.0, 60.0), (400.0, 162.0, 96.0, 60.0)]:
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    happy_alpha = np.maximum(happy_alpha, np.clip((1.12 - d) / 0.30, 0.0, 1.0))
for cx, cy, rx, ry in [(120.0, 72.0, 64.0, 24.0), (392.0, 72.0, 64.0, 24.0)]:
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    happy_alpha = np.maximum(happy_alpha, np.clip((1.15 - d) / 0.35, 0.0, 1.0))
d_m = np.sqrt(((xx - 256.0) / 72.0) ** 2 + ((yy - 344.0) / 44.0) ** 2)
happy_alpha = np.maximum(happy_alpha, np.clip((1.15 - d_m) / 0.35, 0.0, 1.0))
happy_alpha = happy_alpha * (1.0 - hair_keep)
happy_rgb = skin_bg.copy()

feat_h = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
dh = ImageDraw.Draw(feat_h)
for outer_dir, cx in [(-1, 116), (1, 396)]:
    p0 = ((cx + 68 * outer_dir) * SS, 180 * SS)
    p1 = (cx * SS, 120 * SS)
    p2 = ((cx - 58 * outer_dir) * SS, 178 * SS)
    pts = eval_quad_bezier(p0, p1, p2, 48)
    widths = [(3.8 + 7.2 * math.sin(math.pi * i / 48.0)) * SS for i in range(49)]
    draw_thick_curve(dh, pts, widths, lash_col)
    for (dx, dy, ldx, ldy) in [(62, 174, 18, -10), (50, 160, 16, -14)]:
        draw_thick_curve(dh, [((cx + dx*outer_dir)*SS, dy*SS), ((cx + (dx+ldx)*outer_dir)*SS, (dy+ldy)*SS)], [3.0*SS, 0.7*SS], lash_col)
    c0 = ((cx + 46 * outer_dir) * SS, 146 * SS)
    c1 = (cx * SS, 112 * SS)
    c2 = ((cx - 42 * outer_dir) * SS, 146 * SS)
    draw_thick_curve(dh, eval_quad_bezier(c0, c1, c2, 30), [1.5 * SS] * 31, crease_col)
    b0 = ((cx + 56 * outer_dir) * SS, 76 * SS)
    b1 = (cx * SS, 58 * SS)
    b2 = ((cx - 46 * outer_dir) * SS, 70 * SS)
    draw_thick_curve(dh, eval_quad_bezier(b0, b1, b2, 30), [(1.8 + 2.4 * math.sin(math.pi * i / 30.0)) * SS for i in range(31)], brow_col)
    for bi in range(3):
        bx = (cx + (-14 + bi * 15) * outer_dir) * SS
        by = 232 * SS
        dh.line([(bx - 4*SS, by + 9*SS), (bx + 4*SS, by - 9*SS)], fill=(235, 110, 100, 140), width=2*SS)

# Joyful open smile with cute tiny fang
mx_l, mx_r = 210 * SS, 302 * SS
my_top, my_bot = 324 * SS, 374 * SS
top_arc = eval_quad_bezier((mx_l, my_top), (256 * SS, my_top + 6 * SS), (mx_r, my_top), 30)
bot_arc = eval_quad_bezier((mx_r, my_top), (256 * SS, my_bot + 16 * SS), (mx_l, my_top), 30)
dh.polygon(top_arc + bot_arc, fill=(172, 58, 72, 255))
t_top = eval_quad_bezier((228 * SS, 355 * SS), (256 * SS, 344 * SS), (284 * SS, 355 * SS), 20)
t_bot = eval_quad_bezier((284 * SS, 355 * SS), (256 * SS, my_bot + 10 * SS), (228 * SS, 355 * SS), 20)
dh.polygon(t_top + t_bot, fill=(238, 128, 132, 255))
teeth_top = eval_quad_bezier((218 * SS, my_top + 2 * SS), (256 * SS, my_top + 6 * SS), (294 * SS, my_top + 2 * SS), 16)
teeth_bot = [(292*SS, my_top+12*SS), (284*SS, my_top+13*SS), (279*SS, my_top+24*SS), (273*SS, my_top+14*SS), (256*SS, my_top+15*SS), (220*SS, my_top+12*SS)]
dh.polygon(teeth_top + teeth_bot, fill=(255, 252, 250, 255))
draw_thick_curve(dh, top_arc, [(2.6 + 1.2 * math.sin(math.pi * i / 30.0)) * SS for i in range(31)], lash_col)
draw_thick_curve(dh, bot_arc, [1.8 * SS] * 31, (115, 48, 52, 220))

feat_h_ds = np.array(feat_h.resize((W, H), Image.LANCZOS), dtype=np.float32)
fa = (feat_h_ds[:, :, 3] / 255.0) * (1.0 - hair_keep)
happy_rgb = happy_rgb * (1.0 - fa[:, :, None]) + feat_h_ds[:, :, :3] * fa[:, :, None]
happy_final_a = np.clip(np.maximum(happy_alpha, fa), 0.0, 1.0)
for cx, cy in [(116.0, 232.0), (396.0, 232.0)]:
    d2 = ((xx - cx) / 72.0) ** 2 + ((yy - cy) / 40.0) ** 2
    bw = np.exp(-d2 * 1.4) * 0.25 * (1.0 - hair_keep)
    happy_rgb = happy_rgb * (1.0 - bw[:, :, None]) + np.array([250.0, 138.0, 126.0])[None, None, :] * bw[:, :, None]
    happy_final_a = np.clip(np.maximum(happy_final_a, bw * 2.2), 0.0, 1.0)

# Strictly clamp decal alpha to 0 near outer 12px border so 3D ROI edge is 100% invisible!
border = np.minimum(np.minimum(xx, W - 1 - xx), np.minimum(yy, H - 1 - yy))
border_fade = np.clip(border / 16.0, 0.0, 1.0)
happy_final_a *= border_fade
Image.fromarray(np.dstack([np.clip(happy_rgb, 0, 255), np.clip(happy_final_a * 255.0, 0, 255)]).astype(np.uint8), "RGBA").save(os.path.join(DECAL_DIR, "mira_face_happy.png"))

# ---- ANGRY ----
angry_alpha = np.zeros((H, W), dtype=np.float32)
for cx, cy, rx, ry in [(120.0, 72.0, 66.0, 26.0), (392.0, 72.0, 66.0, 26.0)]:
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    angry_alpha = np.maximum(angry_alpha, np.clip((1.15 - d) / 0.35, 0.0, 1.0))
for outer_dir, cx in [(-1, 116.0), (1, 396.0)]:
    t_out = outer_dir * (xx - cx) / 70.0
    line_y = 148.0 - 17.0 * t_out
    in_x = np.clip((84.0 - np.abs(xx - cx)) / 20.0, 0.0, 1.0)
    above_line = np.clip((line_y - yy) / 8.0, 0.0, 1.0)
    below_brow = np.clip((yy - 76.0) / 14.0, 0.0, 1.0)
    angry_alpha = np.maximum(angry_alpha, in_x * above_line * below_brow)
d_ma = np.sqrt(((xx - 256.0) / 70.0) ** 2 + ((yy - 340.0) / 38.0) ** 2)
angry_alpha = np.maximum(angry_alpha, np.clip((1.15 - d_ma) / 0.35, 0.0, 1.0))
angry_alpha = angry_alpha * (1.0 - hair_keep)
angry_rgb = skin_bg.copy()

feat_a = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
da = ImageDraw.Draw(feat_a)
for outer_dir, cx in [(-1, 116), (1, 396)]:
    p0 = ((cx + 68 * outer_dir) * SS, 130 * SS)
    p1 = (cx * SS, 146 * SS)
    p2 = ((cx - 60 * outer_dir) * SS, 166 * SS)
    draw_thick_curve(da, eval_quad_bezier(p0, p1, p2, 40), [(4.2 + 5.2 * math.sin(math.pi * i / 40.0)) * SS for i in range(41)], lash_col)
    draw_thick_curve(da, [((cx + 64*outer_dir)*SS, 132*SS), ((cx + 82*outer_dir)*SS, 120*SS)], [3.4*SS, 0.7*SS], lash_col)
    b0 = ((cx + 60 * outer_dir) * SS, 66 * SS)
    b1 = (cx * SS, 86 * SS)
    b2 = ((cx - 56 * outer_dir) * SS, 122 * SS)
    draw_thick_curve(da, eval_quad_bezier(b0, b1, b2, 36), [(2.4 + 3.6 * math.sin(math.pi * i / 36.0)) * SS for i in range(37)], (48, 24, 16, 255))

f0, f1, f2 = (218 * SS, 350 * SS), (256 * SS, 320 * SS), (294 * SS, 350 * SS)
fpts = eval_quad_bezier(f0, f1, f2, 30)
fbot = eval_quad_bezier((292 * SS, 350 * SS), (256 * SS, 344 * SS), (220 * SS, 350 * SS), 24)
da.polygon(fpts + fbot, fill=(168, 56, 68, 255))
da.line([(230 * SS, 340 * SS), (282 * SS, 340 * SS)], fill=(255, 250, 248, 255), width=4 * SS)
draw_thick_curve(da, fpts, [(2.8 + 1.4 * math.sin(math.pi * i / 30.0)) * SS for i in range(31)], lash_col)
draw_thick_curve(da, fbot, [1.8 * SS] * 25, (95, 38, 42, 230))

feat_a_ds = np.array(feat_a.resize((W, H), Image.LANCZOS), dtype=np.float32)
faa = (feat_a_ds[:, :, 3] / 255.0) * (1.0 - hair_keep)
angry_rgb = angry_rgb * (1.0 - faa[:, :, None]) + feat_a_ds[:, :, :3] * faa[:, :, None]
angry_final_a = np.clip(np.maximum(angry_alpha, faa), 0.0, 1.0) * border_fade
Image.fromarray(np.dstack([np.clip(angry_rgb, 0, 255), np.clip(angry_final_a * 255.0, 0, 255)]).astype(np.uint8), "RGBA").save(os.path.join(DECAL_DIR, "mira_face_angry.png"))
print("Updated clean mira_face_happy.png and mira_face_angry.png!")
