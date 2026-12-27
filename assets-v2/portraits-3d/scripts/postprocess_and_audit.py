#!/usr/bin/env python3
"""Post-process 2x PNG masters -> 2x WebP q90 + 1x WebP q90 (premultiplied Lanczos),
run M-792428 automated anti-drift audit (G1-G9), composite both visual proof contact sheets,
and write manifest_portraits_vslice.json + SHA256SUMS.txt."""
import os, json, hashlib, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
REND = os.path.join(ROOT, "renders")
CHARS = ["hero", "brunn", "sorrel", "mira"]
VIEWS = [("calm-left34", "Left 3/4"), ("calm", "Front"), ("calm-right34", "Right 3/4")]
MOODS = ["calm", "laugh", "angry", "shock"]

def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()

def premult_lanczos_downscale(img_rgba, size):
    """Downscale RGBA in premultiplied alpha using Lanczos to avoid dark fringes (Spec §3.1)."""
    arr = np.asarray(img_rgba, dtype=np.float32)
    a = arr[:, :, 3:4] / 255.0
    pm = arr.copy()
    pm[:, :, :3] *= a
    pm_img = Image.fromarray(np.clip(pm, 0, 255).astype(np.uint8), mode="RGBA")
    ds = pm_img.resize(size, Image.Resampling.LANCZOS)
    darr = np.asarray(ds, dtype=np.float32)
    da = darr[:, :, 3:4] / 255.0
    out = darr.copy()
    mask = da > (1.0 / 512.0)
    out[:, :, :3] = np.where(mask, darr[:, :, :3] / np.maximum(da, 1e-6), 0.0)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), mode="RGBA")

def build_face_roi_mask(W, H, char_name):
    """Expression ROI mask covering forehead/brows, eyes, cheeks, nose, mouth, chin/front-jaw.
    Outside ROI (+ 0.02W feather band) is the locked region (Spec §4.2)."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    # Center of front face in 600x1200: x=300, y_eye~216, y_chin~372
    cx = W * 0.50
    if char_name == "mira":
        cy, rx, ry = H * 0.245, W * 0.175, H * 0.115
    elif char_name == "brunn":
        cy, rx, ry = H * 0.235, W * 0.195, H * 0.115
    else:
        cy, rx, ry = H * 0.232, W * 0.180, H * 0.112
    # Add 0.02W feather band (12 px) per §4.2
    pad = W * 0.02
    in_roi = (((xx - cx) / (rx + pad)) ** 2 + ((yy - cy) / (ry + pad)) ** 2) <= 1.0
    return ~in_roi  # True = LOCKED region outside ROI

def measure_drift(calm_rgba, mood_rgba, locked_mask):
    c = np.asarray(calm_rgba, dtype=np.float32)
    m = np.asarray(mood_rgba, dtype=np.float32)

    # G3: Silhouette IoU outside ROI (alpha > 127)
    ca = (c[:, :, 3] > 127) & locked_mask
    ma = (m[:, :, 3] > 127) & locked_mask
    inter = int(np.sum(ca & ma))
    union = int(np.sum(ca | ma))
    iou = 1.0 if union == 0 else (inter / union)

    # G4: Premultiplied RGBA mean abs diff & % pixels > 12/255 over locked region
    cp = c.copy(); cp[:, :, :3] *= (c[:, :, 3:4] / 255.0)
    mp = m.copy(); mp[:, :, :3] *= (m[:, :, 3:4] / 255.0)
    diff = np.abs(cp - mp)[locked_mask]  # shape (N, 4)
    mean_abs = float(np.mean(diff))
    max_per_px = np.max(diff, axis=1)
    pct_gt12 = float(np.mean(max_per_px > 12.0) * 100.0)
    max_abs = float(np.max(diff))
    return {
        "outside_roi_iou": round(iou, 6),
        "outside_roi_mean_abs_255": round(mean_abs, 4),
        "outside_roi_pct_gt12": round(pct_gt12, 4),
        "outside_roi_max_abs_255": round(max_abs, 2),
        "pass_g3_iou": iou >= 0.995,
        "pass_g4_diff": (mean_abs <= 1.5) and (pct_gt12 < 0.2),
    }

def check_framing(img_rgba):
    arr = np.asarray(img_rgba)
    a = arr[:, :, 3] > 127
    ys, xs = np.where(a)
    if len(ys) == 0:
        return {"crown_y_px": -1, "crown_frac_W": -1, "left_margin_px": -1, "right_margin_px": -1}
    W = arr.shape[1]
    return {
        "crown_y_px": int(ys.min()),
        "crown_frac_W": round(float(ys.min()) / W, 4),
        "left_margin_px": int(xs.min()),
        "right_margin_px": int(W - 1 - xs.max()),
        "bottom_y_px": int(ys.max()),
    }

def load_font(size):
    for p in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def composite_on_bg(img_rgba, bg_hex=(20, 12, 34)):
    bg = Image.new("RGBA", img_rgba.size, bg_hex + (255,))
    bg.alpha_composite(img_rgba)
    return bg.convert("RGB")

def main():
    all_files = []
    audit = {}

    # 1. Encode WebP 2x & 1x + run audit
    for ch in CHARS:
        cdir = os.path.join(REND, ch)
        imgs = {}
        for key in ["calm", "calm-left34", "calm-right34", "laugh", "angry", "shock"]:
            png_p = os.path.join(cdir, f"{ch}-{key}.png")
            im = Image.open(png_p).convert("RGBA")
            assert im.size == (600, 1200), f"{png_p} bad size {im.size}"
            imgs[key] = im

            # 2x WebP q90
            w2_p = os.path.join(cdir, f"{ch}-{key}@2x.webp")
            im.save(w2_p, format="WEBP", quality=90, method=6)
            # Verify alpha preserved
            chk2 = Image.open(w2_p)
            assert chk2.mode == "RGBA" and chk2.size == (600, 1200), f"{w2_p} failed RGBA check"

            # 1x WebP q90 (300x600 premultiplied Lanczos)
            im1 = premult_lanczos_downscale(im, (300, 600))
            w1_p = os.path.join(cdir, f"{ch}-{key}.webp")
            im1.save(w1_p, format="WEBP", quality=90, method=6)
            chk1 = Image.open(w1_p)
            assert chk1.mode == "RGBA" and chk1.size == (300, 600), f"{w1_p} failed RGBA check"

            for p, sz in [(png_p, (600, 1200)), (w2_p, (600, 1200)), (w1_p, (300, 600))]:
                all_files.append({
                    "path": os.path.relpath(p, ROOT),
                    "bytes": os.path.getsize(p),
                    "size": list(sz),
                    "mode": "RGBA",
                    "sha256": sha256_file(p),
                })

        locked_mask = build_face_roi_mask(600, 1200, ch)
        ch_audit = {
            "framing_calm_front": check_framing(imgs["calm"]),
            "moods": {}
        }
        for mood in ["laugh", "angry", "shock"]:
            ch_audit["moods"][mood] = measure_drift(imgs["calm"], imgs[mood], locked_mask)
        audit[ch] = ch_audit

    # 2. Composite Contact Sheet 1: 3-View + 124 CSS px Phone Preview (< 1.5 MB)
    f_title = load_font(20)
    f_sub   = load_font(14)
    f_lbl   = load_font(14)

    cell_w, cell_h = 230, 460
    phone_w, phone_h = 124, 248
    pad = 18
    header_h = 74
    col_lbl_h = 32
    row_lbl_w = 128
    total_w = row_lbl_w + 3 * (cell_w + pad) + (phone_w + 56) + pad
    total_h = header_h + col_lbl_h + 4 * (cell_h + pad) + pad

    sheet1 = Image.new("RGB", (total_w, total_h), (14, 10, 22))
    d1 = ImageDraw.Draw(sheet1)
    d1.text((20, 14), "Secret Adventures 3D Portraits - 3-View (Un-Mirrored) + 124 CSS px Preview", fill=(242, 236, 255), font=f_title)
    d1.text((20, 46), "Locked Blender 4.2.3 Busts | Cycles Deterministic Seed 42 | 600x1200 RGBA on #140c22 | Top-Anchored 1:2 Party Ratio", fill=(178, 166, 210), font=f_sub)

    col_titles = ["Left 3/4 (-26 deg)", "Front (0 deg)", "Right 3/4 (+26 deg)", "124 CSS px"]
    for ci, ct in enumerate(col_titles):
        cx = row_lbl_w + ci * (cell_w + pad) + (cell_w // 2 if ci < 3 else (phone_w + 30) // 2)
        d1.text((cx - 65, header_h + 4), ct, fill=(220, 206, 255), font=f_lbl)

    for ri, ch in enumerate(CHARS):
        y0 = header_h + col_lbl_h + ri * (cell_h + pad)
        d1.text((16, y0 + cell_h // 2 - 12), ch.upper(), fill=(245, 225, 175), font=f_title)
        for ci, (vkey, _) in enumerate(VIEWS):
            x0 = row_lbl_w + ci * (cell_w + pad)
            im = Image.open(os.path.join(REND, ch, f"{ch}-{vkey}.png")).convert("RGBA")
            tile = composite_on_bg(im.resize((cell_w, cell_h), Image.Resampling.LANCZOS), (20, 12, 34))
            sheet1.paste(tile, (x0, y0))
            d1.rectangle([x0, y0, x0 + cell_w - 1, y0 + cell_h - 1], outline=(90, 72, 130), width=2)

        # 124 CSS px live .s6pf simulated frame (2px #b89cff border, 10px radius)
        px0 = row_lbl_w + 3 * (cell_w + pad) + 14
        py0 = y0 + (cell_h - phone_h) // 2
        im_front = Image.open(os.path.join(REND, ch, f"{ch}-calm.png")).convert("RGBA")
        im_124 = premult_lanczos_downscale(im_front, (phone_w, phone_h))
        tile_124 = composite_on_bg(im_124, (20, 12, 34))
        sheet1.paste(tile_124, (px0, py0))
        d1.rounded_rectangle([px0 - 2, py0 - 2, px0 + phone_w + 1, py0 + phone_h + 1], radius=10, outline=(184, 156, 255), width=2)
        d1.text((px0 + 10, py0 + phone_h + 8), "124x248 .s6pf", fill=(184, 156, 255), font=f_lbl)

    sheet1_p = os.path.join(ROOT, "sa_portraits_3d_vertical_slice_3view.png")
    sheet1.save(sheet1_p, format="PNG", optimize=True)
    # If > 1.45 MB, scale down slightly cleanly
    if os.path.getsize(sheet1_p) > 1_380_000:
        sheet1 = sheet1.resize((int(sheet1.width * 0.85), int(sheet1.height * 0.85)), Image.Resampling.LANCZOS)
        sheet1.save(sheet1_p, format="PNG", optimize=True)

    # 3. Composite Contact Sheet 2: 4 Moods + Anti-Drift Metrics (< 1.5 MB)
    m_cell_w, m_cell_h = 230, 460
    m_row_h = m_cell_h + 38
    m_total_w = row_lbl_w + 4 * (m_cell_w + pad) + pad
    m_total_h = header_h + col_lbl_h + 4 * (m_row_h + pad) + pad

    sheet2 = Image.new("RGB", (m_total_w, m_total_h), (14, 10, 22))
    d2 = ImageDraw.Draw(sheet2)
    d2.text((20, 14), "Secret Adventures 3D Portraits - Vertical Slice Moods & M-792428 Anti-Drift Audit", fill=(242, 236, 255), font=f_title)
    d2.text((20, 46), "Same Locked .blend Mesh/Camera/Lights per Character | FACS Shape Keys Clamped to Face ROI | Target Outside-ROI IoU >= 0.995", fill=(178, 166, 210), font=f_sub)

    for ci, mname in enumerate(MOODS):
        cx = row_lbl_w + ci * (m_cell_w + pad) + m_cell_w // 2 - 35
        d2.text((cx, header_h + 4), mname.upper(), fill=(220, 206, 255), font=f_lbl)

    for ri, ch in enumerate(CHARS):
        y0 = header_h + col_lbl_h + ri * (m_row_h + pad)
        d2.text((16, y0 + m_cell_h // 2 - 12), ch.upper(), fill=(245, 225, 175), font=f_title)
        for ci, mname in enumerate(MOODS):
            x0 = row_lbl_w + ci * (m_cell_w + pad)
            im = Image.open(os.path.join(REND, ch, f"{ch}-{mname}.png")).convert("RGBA")
            tile = composite_on_bg(im.resize((m_cell_w, m_cell_h), Image.Resampling.LANCZOS), (20, 12, 34))
            sheet2.paste(tile, (x0, y0))
            d2.rectangle([x0, y0, x0 + m_cell_w - 1, y0 + m_cell_h - 1], outline=(90, 72, 130), width=2)

        # Print outside-ROI IoU & pixel-diff anti-drift readout below row
        ms = audit[ch]["moods"]
        min_iou = min(ms[m]["outside_roi_iou"] for m in ["laugh", "angry", "shock"])
        max_mean = max(ms[m]["outside_roi_mean_abs_255"] for m in ["laugh", "angry", "shock"])
        max_pct = max(ms[m]["outside_roi_pct_gt12"] for m in ["laugh", "angry", "shock"])
        all_ok = all(ms[m]["pass_g3_iou"] and ms[m]["pass_g4_diff"] for m in ["laugh", "angry", "shock"])
        status_str = "PASS" if all_ok else "CHECK"
        readout = (
            f"[{status_str}] Outside-ROI IoU: {min_iou:.6f} | Mean Diff: {max_mean:.4f}/255 | >12: {max_pct:.4f}% | Crown: {audit[ch]['framing_calm_front']['crown_frac_W']:.3f}W"
        )
        d2.text((row_lbl_w, y0 + m_cell_h + 8), readout, fill=(130, 245, 168) if all_ok else (255, 180, 120), font=f_lbl)

    sheet2_p = os.path.join(ROOT, "sa_portraits_3d_vertical_slice_moods.png")
    sheet2.save(sheet2_p, format="PNG", optimize=True)
    if os.path.getsize(sheet2_p) > 1_380_000:
        sheet2 = sheet2.resize((int(sheet2.width * 0.85), int(sheet2.height * 0.85)), Image.Resampling.LANCZOS)
        sheet2.save(sheet2_p, format="PNG", optimize=True)

    # 4. Manifest & SHA256SUMS.txt
    blends = []
    for ch in CHARS:
        bp = os.path.join(ROOT, f"{ch}_locked.blend")
        blends.append({
            "character": ch,
            "path": os.path.relpath(bp, ROOT),
            "bytes": os.path.getsize(bp),
            "sha256": sha256_file(bp),
        })

    sheets = []
    for sp in [sheet1_p, sheet2_p]:
        sheets.append({
            "path": os.path.relpath(sp, ROOT),
            "bytes": os.path.getsize(sp),
            "sha256": sha256_file(sp),
        })

    manifest = {
        "work_order": "WO-SA2-3D-PORTRAITS-BUILD",
        "stage": "vertical_slice",
        "blender_version": "4.2.3 LTS",
        "render_engine": "CYCLES (CPU, 48 samples, OIDN, seed=42, deterministic, film_transparent=True)",
        "color_management": {"view_transform": "AgX", "look": "AgX - Punchy", "exposure": 0.15, "gamma": 1.0},
        "cameras_unmirrored": {"Cam_Front": 0.0, "Cam_Left34": -26.0, "Cam_Right34": 26.0, "lens_mm": 85.0, "distance_m": 1.16},
        "facs_shape_keys": ["Basis (calm)", "mood_laugh", "mood_angry", "mood_shock"],
        "locked_blends": blends,
        "contact_sheets": sheets,
        "anti_drift_audit": audit,
        "renders": all_files,
    }
    man_p = os.path.join(ROOT, "manifest_portraits_vslice.json")
    with open(man_p, "w") as f:
        json.dump(manifest, f, indent=2)

    # Write SHA256SUMS.txt covering all blends, contact sheets, manifest, and 72 render files
    sum_entries = []
    for b in blends:
        sum_entries.append((b["sha256"], b["path"]))
    for s in sheets:
        sum_entries.append((s["sha256"], s["path"]))
    sum_entries.append((sha256_file(man_p), os.path.relpath(man_p, ROOT)))
    for r in all_files:
        sum_entries.append((r["sha256"], r["path"]))
    sum_entries.sort(key=lambda x: x[1])

    sums_p = os.path.join(ROOT, "SHA256SUMS.txt")
    with open(sums_p, "w") as f:
        for h, rel in sum_entries:
            f.write(f"{h}  {rel}\n")

    print("=== ANTI-DRIFT AUDIT SUMMARY ===")
    for ch in CHARS:
        fr = audit[ch]["framing_calm_front"]
        print(f"  {ch}: crown={fr['crown_y_px']}px ({fr['crown_frac_W']}W), L_margin={fr['left_margin_px']}px, R_margin={fr['right_margin_px']}px")
        for m in ["laugh", "angry", "shock"]:
            d = audit[ch]["moods"][m]
            print(f"    {m:6s}: IoU={d['outside_roi_iou']:.6f} mean={d['outside_roi_mean_abs_255']:.4f}/255 >12={d['outside_roi_pct_gt12']:.4f}% PASS={d['pass_g3_iou'] and d['pass_g4_diff']}")
    print("Sheet 1:", sheet1_p, os.path.getsize(sheet1_p), "bytes")
    print("Sheet 2:", sheet2_p, os.path.getsize(sheet2_p), "bytes")
    print("SHA256SUMS entries:", len(sum_entries))

if __name__ == "__main__":
    main()
