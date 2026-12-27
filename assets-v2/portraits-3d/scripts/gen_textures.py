#!/usr/bin/env python3
"""Generate crisp painterly/PBR textures for Secret Adventures 3D portraits."""
import os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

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

def make_iris(name, top_col, mid_col, bot_col, rim_col, pupil_r=0.19, iris_r=0.44):
    """Paint high-craft anime/RPG iris mapped onto eyeball UV (u=0.5, v=0.5 is front center)."""
    S = 512
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    u = (xx / (S - 1) - 0.5) * 2.0  # -1..1
    v = (yy / (S - 1) - 0.5) * 2.0  # -1..1 (top is -1, bottom is +1)
    r = np.sqrt(u*u + v*v)
    ang = np.arctan2(v, u)

    # Sclera base: warm off-white with subtle top shadow under upper eyelid
    img = np.zeros((S, S, 3), dtype=np.float32)
    sclera = np.array([246, 242, 238], dtype=np.float32)
    top_shade = np.clip((-v + 0.15) * 0.55, 0.0, 0.28)
    img[:] = sclera * (1.0 - top_shade[..., None] * np.array([0.35, 0.42, 0.25]))

    # Iris mask
    rn = r / iris_r
    in_iris = np.clip((1.0 - rn) * 18.0, 0.0, 1.0)

    # Vertical anime gradient inside iris (rich deep top, luminous lower crescent)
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

    # Radial fibers
    fibers = (
        0.5 + 0.25 * np.sin(ang * 34.0 + np.sin(rn * 12.0))
        + 0.15 * np.sin(ang * 71.0 - rn * 8.0)
        + 0.10 * np.cos(ang * 19.0 + rn * 5.0)
    )
    col_iris = col_iris * (0.82 + 0.34 * fibers[..., None])

    # Lower luminous crescent glow
    glow = np.exp(-((u / iris_r)**2 * 2.2 + ((v / iris_r - 0.42)**2) * 5.5))
    col_iris = col_iris + glow[..., None] * np.array([75, 80, 75], dtype=np.float32)

    # Dark outer limbal ring
    limbal = np.clip((rn - 0.78) / 0.22, 0.0, 1.0) ** 1.4
    col_iris = col_iris * (1.0 - limbal[..., None]) + rim_c * limbal[..., None]

    # Blend iris onto sclera
    img = img * (1.0 - in_iris[..., None]) + col_iris * in_iris[..., None]

    # Deep pupil
    pr = r / pupil_r
    in_pupil = np.clip((1.0 - pr) * 16.0, 0.0, 1.0)
    pupil_col = np.array([16, 14, 22], dtype=np.float32)
    img = img * (1.0 - in_pupil[..., None]) + pupil_col * in_pupil[..., None]

    # Crisp anime specular catchlights (upper-left main + tiny lower-right secondary)
    c1 = np.exp(-(((u + 0.14) / 0.085)**2 + ((v + 0.14) / 0.085)**2) ** 1.8)
    c2 = np.exp(-(((u - 0.15) / 0.042)**2 + ((v - 0.13) / 0.042)**2) ** 1.8)
    img = img + np.clip(c1 + c2 * 0.85, 0.0, 1.0)[..., None] * 255.0

    img = np.clip(img, 0, 255).astype(np.uint8)
    return save_rgba(img, name)

def make_hair_tex(name, base_rgb, dark_rgb, hi_rgb, seed=1):
    """Crisp fibrous strand hair texture with painterly variation."""
    rng = np.random.default_rng(seed)
    W, H = 512, 512
    x = np.linspace(0, 1, W, dtype=np.float32)
    y = np.linspace(0, 1, H, dtype=np.float32)
    xx, yy = np.meshgrid(x, y)

    # Multi-frequency vertical hair strands
    s1 = np.sin(xx * 2 * math.pi * 24 + np.sin(yy * 6.0) * 1.2)
    s2 = np.sin(xx * 2 * math.pi * 68 + np.sin(yy * 11.0 + 1.3) * 0.8)
    s3 = rng.normal(0, 0.18, (1, W)).astype(np.float32)
    s3 = np.repeat(s3, H, axis=0)
    strand = np.clip(0.5 + 0.25 * s1 + 0.16 * s2 + s3, 0.0, 1.0)

    # Root-to-tip slight gradient + anisotropic highlight band
    band = np.exp(-((yy - 0.36) / 0.14) ** 2) * (0.6 + 0.4 * strand)
    root_dark = np.clip(1.0 - yy * 0.35, 0.65, 1.0)

    base = np.array(base_rgb, dtype=np.float32)
    dark = np.array(dark_rgb, dtype=np.float32)
    hi = np.array(hi_rgb, dtype=np.float32)

    col = dark * (1.0 - strand[..., None]) + base * strand[..., None]
    col = col * root_dark[..., None] + hi * (band[..., None] * 0.38)
    col = np.clip(col, 0, 255).astype(np.uint8)
    return save_rgba(col, name)

def make_skin_tex(name, base_rgb, cheek_rgb, lip_rgb, brow_shadow_rgb, seed=10):
    """Painterly face skin UV map: u in [0,1] wraps around head (u=0.5 front), v in [0,1] bottom to top."""
    rng = np.random.default_rng(seed)
    W, H = 512, 512
    u = np.linspace(0, 1, W, dtype=np.float32)
    v = np.linspace(0, 1, H, dtype=np.float32)
    uu, vv = np.meshgrid(u, v)

    base = np.array(base_rgb, dtype=np.float32)
    cheek = np.array(cheek_rgb, dtype=np.float32)
    lip = np.array(lip_rgb, dtype=np.float32)
    bsh = np.array(brow_shadow_rgb, dtype=np.float32)

    # Subtle painterly micro-grain (prevents plastic over-smoothing!)
    noise = rng.normal(0, 3.2, (H, W, 1)).astype(np.float32)
    col = np.broadcast_to(base, (H, W, 3)).copy() + noise

    # Note: In our head UV, front face is centered at u=0.5, eyes at v~0.52, cheeks v~0.44, mouth v~0.33
    # Rosy cheeks (left & right of nose)
    ch_l = np.exp(-(((uu - 0.415) / 0.055)**2 + ((vv - 0.445) / 0.045)**2))
    ch_r = np.exp(-(((uu - 0.585) / 0.055)**2 + ((vv - 0.445) / 0.045)**2))
    nose_w = np.exp(-(((uu - 0.50) / 0.035)**2 + ((vv - 0.46) / 0.04)**2)) * 0.45
    blush = np.clip((ch_l + ch_r) * 0.65 + nose_w, 0.0, 0.75)
    col = col * (1.0 - blush[..., None]) + cheek * blush[..., None]

    # Subtle warm lip tint at mouth region
    mouth = np.exp(-(((uu - 0.50) / 0.048)**2 + ((vv - 0.325) / 0.022)**2))
    col = col * (1.0 - mouth[..., None] * 0.75) + lip * (mouth[..., None] * 0.75)

    # Subtle eye-socket / under-brow warmth
    es_l = np.exp(-(((uu - 0.435) / 0.045)**2 + ((vv - 0.545) / 0.032)**2))
    es_r = np.exp(-(((uu - 0.565) / 0.045)**2 + ((vv - 0.545) / 0.032)**2))
    es = np.clip((es_l + es_r) * 0.35, 0.0, 0.4)
    col = col * (1.0 - es[..., None]) + bsh * es[..., None]

    col = np.clip(col, 0, 255).astype(np.uint8)
    return save_rgba(col, name)

def make_cloth_metal_tex(name, base_rgb, grain=10.0, weave=False, seed=20):
    rng = np.random.default_rng(seed)
    W, H = 512, 512
    base = np.array(base_rgb, dtype=np.float32)
    col = np.broadcast_to(base, (H, W, 3)).copy()
    n = rng.normal(0, grain, (H, W, 1)).astype(np.float32)
    if weave:
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        w = (np.sin(xx * 0.75) * np.sin(yy * 0.75)) * (grain * 0.8)
        n = n + w[..., None]
    col = np.clip(col + n, 0, 255).astype(np.uint8)
    return save_rgba(col, name)

# 1. Irises
make_iris("iris_hero_blue.png",  (22, 62, 138),  (48, 126, 215), (125, 198, 248), (12, 24, 58),  pupil_r=0.18, iris_r=0.43)
make_iris("iris_brunn_amber.png",(98, 48, 16),   (178, 108, 32), (235, 178, 72),  (42, 20, 8),   pupil_r=0.18, iris_r=0.40)
make_iris("iris_sorrel_turq.png",(18, 86, 118),  (52, 168, 196), (145, 232, 242), (14, 42, 64),  pupil_r=0.19, iris_r=0.46)
make_iris("iris_mira_gold.png",  (118, 56, 14),  (204, 128, 30), (248, 205, 88),  (52, 22, 8),   pupil_r=0.20, iris_r=0.47)

# 2. Hair textures
make_hair_tex("hair_hero_chestnut.png", (118, 66, 38),  (62, 32, 18),   (185, 122, 78),  seed=1)
make_hair_tex("hair_brunn_redbrown.png",(128, 54, 28),  (68, 24, 12),   (196, 104, 56),  seed=2)
make_hair_tex("hair_sorrel_blonde.png", (236, 216, 192),(188, 158, 134),(255, 246, 234), seed=3)
make_hair_tex("hair_mira_darkbrown.png",(72, 42, 30),   (36, 20, 14),   (138, 88, 64),   seed=4)

# 3. Skin textures
make_skin_tex("skin_hero.png",   (232, 184, 148), (222, 142, 118), (192, 116, 104), (186, 134, 104), seed=11)
make_skin_tex("skin_brunn.png",  (206, 148, 108), (198, 116, 86),  (168, 96, 82),   (152, 98, 68),   seed=12)
make_skin_tex("skin_sorrel.png", (246, 208, 182), (240, 154, 142), (218, 132, 128), (208, 156, 138), seed=13)
make_skin_tex("skin_mira.png",   (236, 184, 146), (232, 136, 116), (208, 118, 108), (192, 136, 108), seed=14)

# 4. Cloth & Metal textures
make_cloth_metal_tex("cloth_hero_cape.png",    (32, 68, 156),  grain=8.0,  weave=True,  seed=21)
make_cloth_metal_tex("cloth_brunn_cloak.png",  (138, 28, 32),  grain=10.0, weave=True,  seed=22)
make_cloth_metal_tex("cloth_sorrel_robe.png",  (32, 84, 62),   grain=8.0,  weave=True,  seed=23)
make_cloth_metal_tex("leather_mira_bodice.png",(72, 44, 30),   grain=11.0, weave=False, seed=24)
make_cloth_metal_tex("metal_silver_steel.png", (196, 204, 214),grain=7.0,  weave=False, seed=25)
make_cloth_metal_tex("metal_dark_iron.png",    (76, 82, 92),   grain=10.0, weave=False, seed=26)

print("Generated", len(os.listdir(OUT)), "textures in", OUT)
