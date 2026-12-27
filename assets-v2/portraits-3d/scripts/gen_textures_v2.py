#!/usr/bin/env python3
"""Generate crisp painterly/PBR textures (v2: large rich anime/RPG irises, warm painterly skin)."""
import os, math
import numpy as np
from PIL import Image

OUT = "/workspace/projects/secret-adventures/assets-v2/portraits-3d/textures"
os.makedirs(OUT, exist_ok=True)

def save_rgba(arr_u8, name):
    if arr_u8.shape[2] == 3:
        a = np.full((arr_u8.shape[0], arr_u8.shape[1], 1), 255, dtype=np.uint8)
        arr_u8 = np.concatenate([arr_u8, a], axis=2)
    img = Image.fromarray(arr_u8, mode="RGBA")
    p = os.path.join(OUT, name)
    img.save(p, format="PNG")
    return p

def make_iris(name, top_col, mid_col, bot_col, rim_col, pupil_r=0.30, iris_r=0.68):
    """Large vibrant anime/RPG iris filling most of the visible eye aperture."""
    S = 512
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    u = (xx / (S - 1) - 0.5) * 2.0
    v = (yy / (S - 1) - 0.5) * 2.0
    r = np.sqrt(u*u + v*v)
    ang = np.arctan2(v, u)

    img = np.zeros((S, S, 3), dtype=np.float32)
    sclera = np.array([245, 240, 236], dtype=np.float32)
    top_shade = np.clip((-v + 0.25) * 0.45, 0.0, 0.25)
    img[:] = sclera * (1.0 - top_shade[..., None] * np.array([0.30, 0.36, 0.22]))

    rn = r / iris_r
    in_iris = np.clip((1.0 - rn) * 22.0, 0.0, 1.0)

    t_v = np.clip((v / iris_r + 1.0) * 0.5, 0.0, 1.0)
    top_c = np.array(top_col, dtype=np.float32)
    mid_c = np.array(mid_col, dtype=np.float32)
    bot_c = np.array(bot_col, dtype=np.float32)
    rim_c = np.array(rim_col, dtype=np.float32)

    col_iris = np.where(
        t_v[..., None] < 0.5,
        top_c * (1.0 - t_v[..., None]*2.0) + mid_c * (t_v[..., None]*2.0),
        mid_c * (1.0 - (t_v[..., None]-0.5)*2.0) + bot_c * ((t_v[..., None]-0.5)*2.0)
    )

    fibers = (
        0.5 + 0.25 * np.sin(ang * 32.0 + np.sin(rn * 10.0))
        + 0.15 * np.sin(ang * 64.0 - rn * 7.0)
        + 0.10 * np.cos(ang * 18.0 + rn * 4.0)
    )
    col_iris = col_iris * (0.80 + 0.38 * fibers[..., None])

    # Rich lower crescent highlight
    glow = np.exp(-((u / iris_r)**2 * 2.0 + ((v / iris_r - 0.42)**2) * 4.5))
    col_iris = col_iris + glow[..., None] * np.array([90, 95, 90], dtype=np.float32)

    # Strong dark outer limbal ring
    limbal = np.clip((rn - 0.74) / 0.26, 0.0, 1.0) ** 1.3
    col_iris = col_iris * (1.0 - limbal[..., None]) + rim_c * limbal[..., None]

    img = img * (1.0 - in_iris[..., None]) + col_iris * in_iris[..., None]

    pr = r / pupil_r
    in_pupil = np.clip((1.0 - pr) * 18.0, 0.0, 1.0)
    pupil_col = np.array([14, 12, 20], dtype=np.float32)
    img = img * (1.0 - in_pupil[..., None]) + pupil_col * in_pupil[..., None]

    # Large crisp anime catchlight (upper-left) + secondary sparkle (lower-right)
    c1 = np.exp(-(((u + 0.20) / 0.13)**2 + ((v + 0.20) / 0.13)**2) ** 1.9)
    c2 = np.exp(-(((u - 0.22) / 0.065)**2 + ((v - 0.20) / 0.065)**2) ** 1.9)
    img = img + np.clip(c1 + c2 * 0.90, 0.0, 1.0)[..., None] * 255.0

    return save_rgba(np.clip(img, 0, 255).astype(np.uint8), name)

# Regenerate all 4 irises with larger, richer, super-expressive anime proportions
make_iris("iris_hero_blue.png",  (18, 52, 132),  (42, 118, 215), (125, 205, 252), (10, 20, 52),  pupil_r=0.28, iris_r=0.66)
make_iris("iris_brunn_amber.png",(92, 42, 12),   (176, 102, 28), (242, 184, 72),  (38, 18, 6),   pupil_r=0.27, iris_r=0.62)
make_iris("iris_sorrel_turq.png",(14, 82, 116),  (48, 174, 204), (150, 240, 248), (12, 38, 58),  pupil_r=0.31, iris_r=0.72)
make_iris("iris_mira_gold.png",  (115, 50, 10),  (208, 130, 28), (252, 212, 92),  (46, 18, 6),   pupil_r=0.32, iris_r=0.72)
print("Regenerated v2 large anime/RPG irises.")
