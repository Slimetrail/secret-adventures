#!/usr/bin/env python3
"""Build 4 locked native Blender 4.2.3 half-body/waist-up 3D character busts (v2)
with sculpted eyelid hoods, classic RPG proportions, prominent accessories, and clean framing."""
import bpy, bmesh, math, os, sys, time
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import bust_core as bc

OUT_ROOT = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
REND_ROOT = os.path.join(OUT_ROOT, "renders")

def add_human_ears(prefix, z_eye, rx, skin_mat):
    objs = []
    for side, sx in (("R", -1.0), ("L", 1.0)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.022,
                                             location=(sx * (rx + 0.004), 0.008, z_eye - 0.010))
        ear = bpy.context.active_object
        ear.name = f"{prefix}_Ear_{side}"
        ear.scale = (0.45, 0.72, 1.30)
        ear.rotation_euler = (0.0, sx * 0.12, sx * -0.18)
        ear.data.materials.append(skin_mat)
        bc.set_smooth(ear)
        objs.append(ear)
    return objs

def add_elf_ears(prefix, z_eye, rx, skin_mat):
    objs = []
    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        pts = [
            (sx * (rx - 0.006), 0.006, z_eye - 0.010, 0.017),
            (sx * (rx + 0.024), 0.014, z_eye - 0.004, 0.014),
            (sx * (rx + 0.058), 0.024, z_eye + 0.008, 0.009),
            (sx * (rx + 0.088), 0.034, z_eye + 0.022, 0.0038),
            (sx * (rx + 0.104), 0.040, z_eye + 0.030, 0.0012),
        ]
        segs = 12
        rings = []
        for (px, py, pz, pr) in pts:
            ring = []
            for i in range(segs):
                a = i / segs * 2 * math.pi
                ring.append(bm.verts.new(Vector((px, py + math.cos(a) * pr * 0.46, pz + math.sin(a) * pr))))
            rings.append(ring)
        for k in range(len(rings) - 1):
            for i in range(segs):
                i2 = (i + 1) % segs
                bm.faces.new([rings[k][i], rings[k][i2], rings[k+1][i2], rings[k+1][i]])
        tip = bm.verts.new(Vector((sx * (rx + 0.107), 0.042, z_eye + 0.032)))
        for i in range(segs):
            i2 = (i + 1) % segs
            bm.faces.new([rings[-1][i], rings[-1][i2], tip])
        me = bpy.data.meshes.new(f"{prefix}_ElfEar_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        ear = bpy.data.objects.new(f"{prefix}_ElfEar_{side}", me)
        bpy.context.collection.objects.link(ear)
        ear.data.materials.append(skin_mat)
        bc.set_smooth(ear)
        objs.append(ear)
    return objs

def add_cat_ears(prefix, z_crown, rx, outer_mat, inner_mat):
    """Proud pointed brown-and-cream furry cat ears emerging cleanly from top of Mira's head!"""
    objs = []
    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        levels = [
            (0.000, 0.042, 0.026),
            (0.030, 0.036, 0.022),
            (0.062, 0.023, 0.015),
            (0.090, 0.009, 0.008),
        ]
        segs = 18
        rings = []
        for (h, rw, rd) in levels:
            ring = []
            for i in range(segs):
                a = i / segs * 2 * math.pi
                x = math.cos(a) * rw
                y = math.sin(a) * rd
                if y < 0:
                    y *= 0.35  # sculpted concave front ear cup
                ring.append(bm.verts.new(Vector((x, y, h))))
            rings.append(ring)
        for k in range(len(rings) - 1):
            for i in range(segs):
                i2 = (i + 1) % segs
                bm.faces.new([rings[k][i], rings[k][i2], rings[k+1][i2], rings[k+1][i]])
        tip = bm.verts.new(Vector((0.0, 0.0, 0.106)))
        for i in range(segs):
            i2 = (i + 1) % segs
            bm.faces.new([rings[-1][i], rings[-1][i2], tip])
        me = bpy.data.meshes.new(f"{prefix}_CatEarOuter_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        ear = bpy.data.objects.new(f"{prefix}_CatEarOuter_{side}", me)
        bpy.context.collection.objects.link(ear)
        ear.location = (sx * (rx * 0.64), -0.012, z_crown - 0.010)
        ear.rotation_euler = (math.radians(6), sx * math.radians(-28), sx * math.radians(-12))
        ear.data.materials.append(outer_mat)
        bc.set_smooth(ear)
        objs.append(ear)

        # Warm cream inner ear fur fluff clearly visible inside front cup
        bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=0.028, radius2=0.004, depth=0.074,
                                        location=(sx * (rx * 0.69), -0.024, z_crown + 0.026))
        inn = bpy.context.active_object
        inn.name = f"{prefix}_CatEarInner_{side}"
        inn.scale = (0.88, 0.32, 1.0)
        inn.rotation_euler = (math.radians(6), sx * math.radians(-28), sx * math.radians(-12))
        inn.data.materials.append(inner_mat)
        bc.set_smooth(inn)
        objs.append(inn)
    return objs

def add_pleated_ruffle_ring(name, center, rx, ry, h, waves, amp, mat, tilt_x=0.0):
    """Sculpted wavy pleated cloth ruffle ribbon (much cleaner than spheres!)."""
    bm = bmesh.new()
    segs = waves * 8
    top_v, bot_v = [], []
    cx, cy, cz = center
    for i in range(segs):
        a = i / segs * 2 * math.pi
        w = amp * math.sin(a * waves)
        tx = cx + math.cos(a) * rx
        ty = cy + math.sin(a) * ry
        bx = cx + math.cos(a) * (rx + w + 0.008)
        by = cy + math.sin(a) * (ry + w + 0.008)
        top_v.append(bm.verts.new(Vector((tx, ty, cz + h * 0.5))))
        bot_v.append(bm.verts.new(Vector((bx, by, cz - h * 0.5))))
    for i in range(segs):
        i2 = (i + 1) % segs
        bm.faces.new([bot_v[i], bot_v[i2], top_v[i2], top_v[i]])
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.003)
    me = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    obj.rotation_euler = (tilt_x, 0.0, 0.0)
    obj.data.materials.append(mat)
    bc.set_smooth(obj)
    return obj

# ===========================================================================
# 1. HERO (Human Knight)
# ===========================================================================
def build_hero():
    bc.clear_scene()
    cams = bc.setup_locked_scene()

    skin_mat   = bc.make_skin_mat("Mat_Hero_Skin", "skin_hero.png", roughness=0.56, sss=0.18)
    iris_mat   = bc.make_iris_mat("Mat_Hero_Iris", "iris_hero_blue.png")
    hair_mat   = bc.make_hair_mat("Mat_Hero_Hair", "hair_hero_chestnut.png", roughness=0.44)
    steel_mat  = bc.make_textured_pbr("Mat_Hero_Steel", "metal_silver_steel.png", metallic=0.90, roughness=0.22, bump_str=0.06)
    cape_mat   = bc.make_textured_pbr("Mat_Hero_Cape", "cloth_hero_cape.png", metallic=0.0, roughness=0.78, bump_str=0.12, sheen=0.35)
    tunic_mat  = bc.make_solid_mat("Mat_Hero_Tunic", (0.10, 0.14, 0.24, 1.0), roughness=0.82)
    gold_mat   = bc.make_gold_mat("Mat_Hero_Gold")
    sapph_mat  = bc.make_sapphire_mat("Mat_Hero_Sapphire")
    lash_mat   = bc.make_dark_lash_mat("Mat_Hero_Lash")
    mouth_mat  = bc.make_mouth_dark_mat("Mat_Hero_Mouth")
    teeth_mat  = bc.make_teeth_mat("Mat_Hero_Teeth")
    tongue_mat = bc.make_tongue_mat("Mat_Hero_Tongue")

    # Classic heroic RPG head ratio (wider cheeks, shorter head & neck!)
    cfg = dict(
        z_crown=0.865, z_eye=0.752, z_chin=0.642,
        head_rx=0.098, head_ry=0.104, jaw_taper=0.68, cheek_full=0.008,
        eye_x=0.036, eye_y=-0.088, eye_r=0.0175,
        nose_len=0.038, nose_w=0.013, nose_proj=0.018,
        mouth_z=0.684, mouth_w=0.026, mouth_y=-0.088,
        brow_ridge=0.007, brow_thick=0.0062,
        neck_r=0.049, neck_bot_z=0.540,
        z_shoulder=0.560, shoulder_w=0.172, chest_w=0.144, waist_w=0.118, chest_d=0.098,
        arm_r=0.046, is_female=False, is_brunn=False, is_mira=False
    )

    bc.build_sculpted_head("Hero_Head", cfg, skin_mat, mouth_mat)
    bc.build_eyes_lashes_brows_mouth("Hero", cfg, skin_mat, iris_mat, lash_mat, hair_mat, teeth_mat, tongue_mat)
    add_human_ears("Hero", cfg["z_eye"], cfg["head_rx"], skin_mat)

    # Full, dynamic spiky chestnut-brown hair (cleanly inside 0.04W crown band!)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=0.106)
    for v in bm.verts:
        v.co.x *= 1.04
        v.co.y = v.co.y * 1.06 + 0.014
        v.co.z = v.co.z * 0.88 + 0.790
        if v.co.z < 0.768 and v.co.y < -0.02:
            v.co.z = 0.768 + (v.co.z - 0.768) * 0.12
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = (0.5 + l.vert.co.x * 4.0, (l.vert.co.z - 0.65) * 3.0)

    # Sweeping heroic forehead bangs
    bang_specs = [
        (-0.084, -0.056, 0.842, -0.106, -0.078, 0.778, 0.022),
        (-0.058, -0.080, 0.855, -0.076, -0.102, 0.775, 0.024),
        (-0.028, -0.094, 0.862, -0.042, -0.112, 0.778, 0.024),
        ( 0.004, -0.096, 0.865, -0.008, -0.114, 0.774, 0.025),
        ( 0.034, -0.092, 0.860,  0.024, -0.110, 0.780, 0.023),
        ( 0.062, -0.078, 0.852,  0.078, -0.098, 0.776, 0.023),
        ( 0.086, -0.054, 0.840,  0.106, -0.076, 0.780, 0.022),
    ]
    for (x0, y0, z0, x1, y1, z1, r0) in bang_specs:
        bc.add_hair_strand(bm, uv, [(x0, y0, z0), ((x0+x1)*0.5, (y0+y1)*0.5-0.008, (z0+z1)*0.5+0.010), (x1, y1, z1)],
                           [r0, r0*0.74, 0.003], flat=0.52)

    # Crown & top heroic spikes (capped around Z=0.905 so crown_frac_W ~ 0.045!)
    for k in range(18):
        ang = (k / 18.0) * 2.0 * math.pi
        sx, sy = math.sin(ang), math.cos(ang)
        p0 = (sx * 0.048, sy * 0.048 + 0.010, 0.850)
        p1 = (sx * 0.105, sy * 0.102 + 0.012, 0.858 + 0.010 * (1.0 - abs(sy)))
        p2 = (sx * 0.138, sy * 0.126 + 0.018, 0.862 + 0.012 * max(0.0, 0.5 - sy))
        bc.add_hair_strand(bm, uv, [p0, p1, p2], [0.028, 0.020, 0.003], flat=0.58)

    for sx in (-1.0, 1.0):
        for k in range(5):
            y_off = -0.048 + k * 0.028
            bc.add_hair_strand(bm, uv, [
                (sx * 0.096, y_off, 0.820 - k * 0.006),
                (sx * 0.118, y_off + 0.006, 0.758 - k * 0.010),
                (sx * 0.126, y_off + 0.016, 0.695 - k * 0.014),
            ], [0.024, 0.017, 0.003], flat=0.55)

    me = bpy.data.meshes.new("Hero_Hair_Mesh")
    bm.to_mesh(me)
    bm.free()
    hobj = bpy.data.objects.new("Hero_Hair", me)
    bpy.context.collection.objects.link(hobj)
    hobj.data.materials.append(hair_mat)
    bc.set_smooth(hobj)

    bc.add_sculpted_torso_arms("Hero", cfg, steel_mat, sleeve_mat=tunic_mat)

    # Gorget collar + Gold trim
    bc.add_lathe_mesh("Hero_Gorget", [
        (0.092, 0.525), (0.098, 0.555), (0.076, 0.590), (0.066, 0.612), (0.058, 0.612), (0.068, 0.582)
    ], center=(0, 0.008, 0), scale_xy=(1.12, 0.96), mat=steel_mat)
    bc.add_lathe_mesh("Hero_GorgetGoldTrim", [
        (0.068, 0.608), (0.070, 0.616), (0.061, 0.616), (0.059, 0.608)
    ], center=(0, 0.008, 0), scale_xy=(1.12, 0.96), mat=gold_mat)

    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new("UVMap")
        bc.add_hair_strand(bm, uv, [
            (0.0, -0.106, 0.365),
            (sx * 0.064, -0.098, 0.440),
            (sx * 0.120, -0.076, 0.522),
        ], [0.011, 0.010, 0.011], flat=0.55)
        me = bpy.data.meshes.new(f"Hero_GoldTrim_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        gt = bpy.data.objects.new(f"Hero_GoldTrim_{side}", me)
        bpy.context.collection.objects.link(gt)
        gt.data.materials.append(gold_mat)
        bc.set_smooth(gt)

        for tier, (tz, tr, ty) in enumerate([(0.552, 0.072, 0.0), (0.504, 0.066, 0.004)]):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=14, radius=tr,
                                                 location=(sx * (0.148 + tier * 0.012), ty, tz))
            p = bpy.context.active_object
            p.name = f"Hero_Pauldron_{side}_{tier}"
            p.scale = (1.06, 1.14, 0.72)
            p.rotation_euler = (0.0, sx * math.radians(18 + tier * 8), 0.0)
            p.data.materials.append(steel_mat)
            bc.set_smooth(p)

            bpy.ops.mesh.primitive_torus_add(major_radius=tr * 1.02, minor_radius=0.0055,
                                             major_segments=28, minor_segments=10,
                                             location=(sx * (0.148 + tier * 0.012), ty, tz - 0.018))
            gt2 = bpy.context.active_object
            gt2.name = f"Hero_PauldronTrim_{side}_{tier}"
            gt2.scale = (1.06, 1.14, 0.72)
            gt2.rotation_euler = (0.0, sx * math.radians(18 + tier * 8), 0.0)
            gt2.data.materials.append(gold_mat)
            bc.set_smooth(gt2)

    # Royal-Blue Cape draped over shoulders & falling behind torso
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    rows, cols = 14, 28
    grid = []
    for j in range(rows):
        v = j / (rows - 1)
        z = 0.592 - v * 0.70
        row = []
        for i in range(cols):
            u = i / (cols - 1)
            ang = (u - 0.5) * math.pi * 1.48
            rx_c = 0.142 + v * 0.068 + 0.012 * math.sin(u * math.pi * 7.0) * v
            ry_c = 0.105 + v * 0.046 + 0.010 * math.cos(u * math.pi * 7.0) * v
            x = math.sin(ang) * rx_c
            y = math.cos(ang) * ry_c + 0.018
            if abs(ang) > math.pi * 0.52 and v < 0.35:
                y -= 0.028 * (1.0 - v / 0.35)
            row.append(bm.verts.new(Vector((x, y, z))))
        grid.append(row)
    for j in range(rows - 1):
        for i in range(cols - 1):
            f = bm.faces.new([grid[j][i], grid[j][i+1], grid[j+1][i+1], grid[j+1][i]])
            for l, uv_c in zip(f.loops, [(i/cols, j/rows), ((i+1)/cols, j/rows), ((i+1)/cols, (j+1)/rows), (i/cols, (j+1)/rows)]):
                l[uv].uv = uv_c
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.010)
    me = bpy.data.meshes.new("Hero_Cape_Mesh")
    bm.to_mesh(me)
    bm.free()
    cape = bpy.data.objects.new("Hero_Cape", me)
    bpy.context.collection.objects.link(cape)
    cape.data.materials.append(cape_mat)
    bc.set_smooth(cape)

    bc.add_faceted_gem("Hero_Sapphire_R", (-0.088, -0.094, 0.542), scale=(0.016, 0.010, 0.020), gem_mat=sapph_mat, bezel_mat=gold_mat)
    bc.add_faceted_gem("Hero_Sapphire_L", ( 0.088, -0.094, 0.542), scale=(0.016, 0.010, 0.020), gem_mat=sapph_mat, bezel_mat=gold_mat)
    bc.add_faceted_gem("Hero_Sapphire_Chest", (0.0, -0.108, 0.450), scale=(0.020, 0.012, 0.027), gem_mat=sapph_mat, bezel_mat=gold_mat)

    bc.add_lathe_mesh("Hero_Belt", [(0.124, 0.060), (0.127, 0.098), (0.120, 0.098)], center=(0, 0, 0), scale_xy=(1.0, 0.80), mat=tunic_mat)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, -0.102, 0.079))
    bkl = bpy.context.active_object
    bkl.name = "Hero_BeltBuckle"
    bkl.scale = (0.048, 0.014, 0.042)
    bkl.data.materials.append(gold_mat)

    return cams

# ===========================================================================
# 2. BRUNN (Dwarf Warrior)
# ===========================================================================
def build_brunn():
    bc.clear_scene()
    cams = bc.setup_locked_scene()

    skin_mat   = bc.make_skin_mat("Mat_Brunn_Skin", "skin_brunn.png", roughness=0.62, sss=0.14)
    iris_mat   = bc.make_iris_mat("Mat_Brunn_Iris", "iris_brunn_amber.png")
    hair_mat   = bc.make_hair_mat("Mat_Brunn_Hair", "hair_brunn_redbrown.png", roughness=0.52)
    brow_mat   = bc.make_solid_mat("Mat_Brunn_Brow", (0.14, 0.06, 0.025, 1.0), roughness=0.65)
    iron_mat   = bc.make_textured_pbr("Mat_Brunn_Iron", "metal_dark_iron.png", metallic=0.86, roughness=0.34, bump_str=0.12)
    cloak_mat  = bc.make_textured_pbr("Mat_Brunn_Cloak", "cloth_brunn_cloak.png", metallic=0.0, roughness=0.84, bump_str=0.14, sheen=0.30)
    leather_m  = bc.make_textured_pbr("Mat_Brunn_Leather", "leather_mira_bodice.png", metallic=0.0, roughness=0.72, bump_str=0.12)
    bronze_mat = bc.make_bronze_mat("Mat_Brunn_Bronze")
    gold_mat   = bc.make_gold_mat("Mat_Brunn_Gold")
    lash_mat   = bc.make_dark_lash_mat("Mat_Brunn_Lash")
    mouth_mat  = bc.make_mouth_dark_mat("Mat_Brunn_Mouth")
    teeth_mat  = bc.make_teeth_mat("Mat_Brunn_Teeth")
    tongue_mat = bc.make_tongue_mat("Mat_Brunn_Tongue")

    cfg = dict(
        z_crown=0.875, z_eye=0.760, z_chin=0.640,
        head_rx=0.104, head_ry=0.108, jaw_taper=0.84, cheek_full=0.011,
        eye_x=0.038, eye_y=-0.094, eye_r=0.016,
        nose_len=0.042, nose_w=0.021, nose_proj=0.022,
        mouth_z=0.684, mouth_w=0.032, mouth_y=-0.092,
        brow_ridge=0.012, brow_thick=0.0115,
        neck_r=0.064, neck_bot_z=0.530,
        z_shoulder=0.555, shoulder_w=0.172, chest_w=0.158, waist_w=0.146, chest_d=0.114,
        arm_r=0.052, is_female=False, is_brunn=True, is_mira=False
    )

    bc.build_sculpted_head("Brunn_Head", cfg, skin_mat, mouth_mat)
    bc.build_eyes_lashes_brows_mouth("Brunn", cfg, skin_mat, iris_mat, lash_mat, brow_mat, teeth_mat, tongue_mat)
    add_human_ears("Brunn", cfg["z_eye"], cfg["head_rx"], skin_mat)

    bpy.ops.mesh.primitive_torus_add(major_radius=0.013, minor_radius=0.0028,
                                     major_segments=20, minor_segments=8,
                                     location=(cfg["head_rx"] + 0.008, 0.004, cfg["z_eye"] - 0.038))
    earring = bpy.context.active_object
    earring.name = "Brunn_GoldEarring_L"
    earring.rotation_euler = (0.0, math.radians(82), 0.0)
    earring.data.materials.append(gold_mat)
    bc.set_smooth(earring)

    # Rich Reddish-Brown Swept-Back Mane (lowered cleanly on forehead, rugged dwarf hairline!)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    bmesh.ops.create_uvsphere(bm, u_segments=26, v_segments=16, radius=0.110)
    for v in bm.verts:
        v.co.x *= 1.04
        v.co.y = v.co.y * 1.06 + 0.016
        v.co.z = v.co.z * 0.86 + 0.800
        if v.co.z < 0.785 and v.co.y < -0.025:
            v.co.z = 0.785 + (v.co.z - 0.785) * 0.1
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = (0.5 + l.vert.co.x * 4.0, (l.vert.co.z - 0.65) * 3.0)

    for k in range(22):
        t = k / 21.0
        ang = (t - 0.5) * math.pi * 1.35
        sx, sy = math.sin(ang), math.cos(ang)
        bc.add_hair_strand(bm, uv, [
            (sx * 0.075, -0.076 + sy * 0.05, 0.865),
            (sx * 0.116, 0.035 + sy * 0.055, 0.818),
            (sx * 0.132, 0.080 + sy * 0.055, 0.700),
            (sx * 0.142, 0.095 + sy * 0.050, 0.575),
        ], [0.024, 0.025, 0.022, 0.006], flat=0.58)
    me = bpy.data.meshes.new("Brunn_Hair_Mesh")
    bm.to_mesh(me)
    bm.free()
    hobj = bpy.data.objects.new("Brunn_Hair", me)
    bpy.context.collection.objects.link(hobj)
    hobj.data.materials.append(hair_mat)
    bc.set_smooth(hobj)

    # Full Mustache with FACS shape keys
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    for sx in (-1.0, 1.0):
        for dz, dy, r0 in [(0.004, -0.004, 0.017), (-0.003, 0.0, 0.014)]:
            bc.add_hair_strand(bm, uv, [
                (sx * 0.004, -0.108 + dy, 0.704 + dz),
                (sx * 0.036, -0.106 + dy, 0.698 + dz),
                (sx * 0.070, -0.090 + dy, 0.674 + dz),
                (sx * 0.090, -0.064 + dy, 0.638 + dz),
            ], [r0, r0*1.05, r0*0.85, 0.006], flat=0.65)
    me = bpy.data.meshes.new("Brunn_Mustache_Mesh")
    bm.to_mesh(me)
    bm.free()
    must = bpy.data.objects.new("Brunn_Mustache", me)
    bpy.context.collection.objects.link(must)
    must.data.materials.append(hair_mat)
    bc.set_smooth(must)
    must.shape_key_add(name="Basis", from_mix=False)
    sk_l = must.shape_key_add(name="mood_laugh", from_mix=False)
    sk_a = must.shape_key_add(name="mood_angry", from_mix=False)
    sk_s = must.shape_key_add(name="mood_shock", from_mix=False)
    for i, v in enumerate(must.data.vertices):
        co = v.co
        w = max(0.0, 1.0 - (abs(co.x) / 0.075) ** 2)
        sk_l.data[i].co = co + Vector((0.0, -0.004 * w, 0.011 * w))
        sk_a.data[i].co = co + Vector((0.0, -0.005 * w, 0.012 * w))
        sk_s.data[i].co = co + Vector((0.0, -0.002 * w, 0.007 * w))

    # Full 3-Part Braided Beard + 3 Carved Bronze Clasps
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    for k in range(13):
        t = (k / 12.0 - 0.5) * 2.0
        bx = t * 0.090
        by = -0.098 + (t * t) * 0.055
        bz0 = 0.658 + (t * t) * 0.058
        bc.add_hair_strand(bm, uv, [
            (bx, by, bz0),
            (bx * 0.96, by - 0.010, bz0 - 0.055),
            (bx * 0.85, by - 0.016, bz0 - 0.115),
        ], [0.022, 0.024, 0.016], flat=0.72)

    braid_specs = [
        ("R", (-0.068, -0.096, 0.635), (-0.084, -0.118, 0.435), (-0.090, -0.122, 0.365), 0.022, 3.5),
        ("C", ( 0.000, -0.108, 0.620), ( 0.000, -0.128, 0.385), ( 0.000, -0.130, 0.305), 0.030, 3.8),
        ("L", ( 0.068, -0.096, 0.635), ( 0.084, -0.118, 0.435), ( 0.090, -0.122, 0.365), 0.022, 3.5),
    ]
    for bside, p0, pc, pt, brad, bturns in braid_specs:
        bc.add_rope_braid(bm, uv, p0, pc, brad, turns=bturns, steps=34)
        for k in range(5):
            ang = (k / 5.0) * 2.0 * math.pi
            ox, oy = math.cos(ang) * brad * 0.35, math.sin(ang) * brad * 0.30
            bc.add_hair_strand(bm, uv, [
                (pc[0] + ox*0.5, pc[1] + oy*0.5, pc[2] - 0.015),
                (pc[0] + ox*1.3, pc[1] + oy*1.1, (pc[2] + pt[2]) * 0.5),
                (pt[0] + ox*0.2, pt[1] + oy*0.2, pt[2]),
            ], [brad * 0.45, brad * 0.52, 0.003], flat=0.75)

    me = bpy.data.meshes.new("Brunn_Beard_Mesh")
    bm.to_mesh(me)
    bm.free()
    beard = bpy.data.objects.new("Brunn_Beard", me)
    bpy.context.collection.objects.link(beard)
    beard.data.materials.append(hair_mat)
    bc.set_smooth(beard)

    for bside, p0, pc, pt, brad, _ in braid_specs:
        bc.add_lathe_mesh(f"Brunn_BeardClasp_{bside}", [
            (brad*0.86, -0.022), (brad*1.04, -0.020), (brad*0.92, -0.014),
            (brad*0.94,  0.000), (brad*0.92,  0.014), (brad*1.04,  0.020), (brad*0.86, 0.022)
        ], center=pc, segs=24, mat=bronze_mat)

    bc.add_sculpted_torso_arms("Brunn", cfg, iron_mat, sleeve_mat=leather_m)

    # Layered Dark-Iron Pauldrons (tucked cleanly so L/R margins >= 24px!)
    for side, sx in (("R", -1.0), ("L", 1.0)):
        for tier in range(3):
            bpy.ops.mesh.primitive_uv_sphere_add(
                segments=24, ring_count=14, radius=0.072 - tier * 0.004,
                location=(sx * (0.148 + tier * 0.012), 0.004, 0.542 - tier * 0.042)
            )
            p = bpy.context.active_object
            p.name = f"Brunn_Pauldron_{side}_{tier}"
            p.scale = (1.02, 1.12, 0.62)
            p.rotation_euler = (0.0, sx * math.radians(18 + tier * 7), 0.0)
            p.data.materials.append(iron_mat)
            bc.set_smooth(p)

    # Crimson Shoulder Cloak
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    rows, cols = 12, 26
    grid = []
    for j in range(rows):
        v = j / (rows - 1)
        z = 0.605 - v * 0.70
        row = []
        for i in range(cols):
            u = i / (cols - 1)
            ang = (u - 0.5) * math.pi * 1.45
            rx_c = 0.155 + v * 0.048 + 0.010 * math.sin(u * math.pi * 8.0) * v
            ry_c = 0.120 + v * 0.038
            x = math.sin(ang) * rx_c
            y = math.cos(ang) * ry_c + 0.018
            if abs(ang) > math.pi * 0.55 and v < 0.30:
                y -= 0.030 * (1.0 - v / 0.30)
            row.append(bm.verts.new(Vector((x, y, z))))
        grid.append(row)
    for j in range(rows - 1):
        for i in range(cols - 1):
            f = bm.faces.new([grid[j][i], grid[j][i+1], grid[j+1][i+1], grid[j+1][i]])
            for l, uv_c in zip(f.loops, [(i/cols, j/rows), ((i+1)/cols, j/rows), ((i+1)/cols, (j+1)/rows), (i/cols, (j+1)/rows)]):
                l[uv].uv = uv_c
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.014)
    me = bpy.data.meshes.new("Brunn_Cloak_Mesh")
    bm.to_mesh(me)
    bm.free()
    cloak = bpy.data.objects.new("Brunn_Cloak", me)
    bpy.context.collection.objects.link(cloak)
    cloak.data.materials.append(cloak_mat)
    bc.set_smooth(cloak)

    for side, sx in (("R", -1.0), ("L", 1.0)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.025, depth=0.012,
                                            location=(sx * 0.106, -0.104, 0.520))
        cl = bpy.context.active_object
        cl.name = f"Brunn_CloakClasp_{side}"
        cl.rotation_euler = (math.radians(80), 0.0, sx * math.radians(-22))
        cl.data.materials.append(bronze_mat)
        bc.set_smooth(cl)

    bc.add_lathe_mesh("Brunn_Belt", [(0.152, 0.075), (0.156, 0.135), (0.148, 0.135)], center=(0, 0, 0), scale_xy=(1.0, 0.80), mat=leather_m)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.044, depth=0.018, location=(0.0, -0.124, 0.105))
    bk = bpy.context.active_object
    bk.name = "Brunn_BeltBuckle"
    bk.rotation_euler = (math.radians(90), 0.0, 0.0)
    bk.data.materials.append(bronze_mat)
    bc.set_smooth(bk)

    return cams

# ===========================================================================
# 3. SORREL (Elf Mage)
# ===========================================================================
def build_sorrel():
    bc.clear_scene()
    cams = bc.setup_locked_scene()

    skin_mat   = bc.make_skin_mat("Mat_Sorrel_Skin", "skin_sorrel.png", roughness=0.52, sss=0.22)
    iris_mat   = bc.make_iris_mat("Mat_Sorrel_Iris", "iris_sorrel_turq.png")
    hair_mat   = bc.make_hair_mat("Mat_Sorrel_Hair", "hair_sorrel_blonde.png", roughness=0.40)
    brow_mat   = bc.make_solid_mat("Mat_Sorrel_Brow", (0.56, 0.44, 0.34, 1.0), roughness=0.55)
    robe_mat   = bc.make_textured_pbr("Mat_Sorrel_Robe", "cloth_sorrel_robe.png", metallic=0.0, roughness=0.80, bump_str=0.10, sheen=0.30)
    gold_mat   = bc.make_gold_mat("Mat_Sorrel_Gold")
    laurel_mat = bc.make_solid_mat("Mat_Sorrel_Laurel", (0.20, 0.56, 0.22, 1.0), metallic=0.25, roughness=0.32)
    lace_mat   = bc.make_white_lace_mat("Mat_Sorrel_Lace")
    sapph_mat  = bc.make_sapphire_mat("Mat_Sorrel_Sapphire")
    leather_m  = bc.make_textured_pbr("Mat_Sorrel_Belt", "leather_mira_bodice.png", metallic=0.0, roughness=0.68, bump_str=0.10)
    lash_mat   = bc.make_dark_lash_mat("Mat_Sorrel_Lash")
    mouth_mat  = bc.make_mouth_dark_mat("Mat_Sorrel_Mouth")
    teeth_mat  = bc.make_teeth_mat("Mat_Sorrel_Teeth")
    tongue_mat = bc.make_tongue_mat("Mat_Sorrel_Tongue")

    # Classic appealing anime-elf head ratio (wider softer cheeks, shorter head & graceful neck!)
    cfg = dict(
        z_crown=0.880, z_eye=0.766, z_chin=0.660,
        head_rx=0.096, head_ry=0.098, jaw_taper=0.56, cheek_full=0.008,
        eye_x=0.036, eye_y=-0.084, eye_r=0.0205,
        nose_len=0.031, nose_w=0.0095, nose_proj=0.013,
        mouth_z=0.698, mouth_w=0.021, mouth_y=-0.082,
        brow_ridge=0.002, brow_thick=0.0040,
        neck_r=0.038, neck_bot_z=0.545,
        z_shoulder=0.565, shoulder_w=0.146, chest_w=0.126, waist_w=0.100, chest_d=0.088,
        arm_r=0.044, is_female=True, is_brunn=False, is_mira=False
    )

    bc.build_sculpted_head("Sorrel_Head", cfg, skin_mat, mouth_mat)
    bc.build_eyes_lashes_brows_mouth("Sorrel", cfg, skin_mat, iris_mat, lash_mat, brow_mat, teeth_mat, tongue_mat)
    add_elf_ears("Sorrel", cfg["z_eye"], cfg["head_rx"], skin_mat)

    # Long Pale-Blonde Hair (full soft crown, wispy curtain bangs, framing cheek tendrils, lush waterfall!)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=0.104)
    for v in bm.verts:
        v.co.x *= 1.05
        v.co.y = v.co.y * 1.05 + 0.012
        v.co.z = v.co.z * 0.90 + 0.802
        if v.co.z < 0.785 and v.co.y < -0.02:
            v.co.z = 0.785 + (v.co.z - 0.785) * 0.1
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = (0.5 + l.vert.co.x * 4.0, (l.vert.co.z - 0.65) * 3.0)

    bangs = [
        (-0.080, -0.056, 0.862, -0.096, -0.072, 0.762, 0.020),
        (-0.052, -0.080, 0.872, -0.064, -0.098, 0.782, 0.020),
        (-0.022, -0.092, 0.878, -0.030, -0.104, 0.788, 0.018),
        ( 0.004, -0.094, 0.880,  0.008, -0.104, 0.784, 0.017),
        ( 0.028, -0.090, 0.876,  0.036, -0.102, 0.788, 0.018),
        ( 0.056, -0.078, 0.870,  0.068, -0.096, 0.782, 0.020),
        ( 0.082, -0.054, 0.860,  0.096, -0.070, 0.762, 0.020),
    ]
    for (x0, y0, z0, x1, y1, z1, r0) in bangs:
        bc.add_hair_strand(bm, uv, [(x0, y0, z0), ((x0+x1)*0.5, (y0+y1)*0.5-0.006, (z0+z1)*0.5+0.008), (x1, y1, z1)],
                           [r0, r0*0.75, 0.002], flat=0.45)

    for sx in (-1.0, 1.0):
        bc.add_hair_strand(bm, uv, [
            (sx*0.090, -0.052, 0.835),
            (sx*0.104, -0.060, 0.715),
            (sx*0.096, -0.082, 0.580),
            (sx*0.106, -0.096, 0.430),
            (sx*0.096, -0.094, 0.320),
        ], [0.020, 0.019, 0.016, 0.013, 0.002], flat=0.48)
        bc.add_hair_strand(bm, uv, [
            (sx*0.100, -0.022, 0.830),
            (sx*0.118, -0.018, 0.695),
            (sx*0.128, -0.044, 0.520),
            (sx*0.120, -0.058, 0.360),
        ], [0.020, 0.019, 0.016, 0.0025], flat=0.48)

    for k in range(20):
        t = k / 19.0
        ang = (t - 0.5) * math.pi * 1.25
        sx, sy = math.sin(ang), math.cos(ang)
        wave = 0.014 * math.sin(k * 1.7)
        bc.add_hair_strand(bm, uv, [
            (sx * 0.092, 0.020 + sy * 0.065, 0.860),
            (sx * 0.125, 0.045 + sy * 0.075, 0.710),
            (sx * 0.155 + wave, 0.075 + sy * 0.085, 0.500),
            (sx * 0.175 - wave, 0.095 + sy * 0.090, 0.260),
            (sx * 0.185 + wave, 0.105 + sy * 0.095, 0.050),
        ], [0.026, 0.027, 0.026, 0.020, 0.004], flat=0.48)

    me = bpy.data.meshes.new("Sorrel_Hair_Mesh")
    bm.to_mesh(me)
    bm.free()
    hobj = bpy.data.objects.new("Sorrel_Hair", me)
    bpy.context.collection.objects.link(hobj)
    hobj.data.materials.append(hair_mat)
    bc.set_smooth(hobj)

    # Prominent Green-and-Gold Laurel Leaf Ornament cleanly on front-outer LEFT temple (+X)!
    for k in range(9):
        ang = math.radians(-42 + k * 14)
        l_mat = laurel_mat if k % 2 == 0 else gold_mat
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.016,
                                             location=(0.092 + math.cos(ang)*0.014, -0.072 + k*0.003, 0.832 + math.sin(ang)*0.032))
        leaf = bpy.context.active_object
        leaf.name = f"Sorrel_LaurelLeaf_{k}"
        leaf.scale = (0.36, 0.60, 1.95)
        leaf.rotation_euler = (math.radians(14), math.radians(-24) + ang * 0.55, math.radians(-32))
        leaf.data.materials.append(l_mat)
        bc.set_smooth(leaf)
    bc.add_faceted_gem("Sorrel_LaurelGem", (0.100, -0.072, 0.832), scale=(0.007, 0.006, 0.010), gem_mat=sapph_mat, bezel_mat=gold_mat)

    bc.add_sculpted_torso_arms("Sorrel", cfg, robe_mat, sleeve_mat=robe_mat)

    # Draped Mage Hood Collar + Gold Trim
    bc.add_lathe_mesh("Sorrel_HoodCollar", [
        (0.150, 0.520), (0.160, 0.550), (0.136, 0.588), (0.088, 0.610), (0.064, 0.594), (0.092, 0.562)
    ], center=(0, 0.024, 0), scale_xy=(1.08, 0.92), mat=robe_mat)
    bc.add_lathe_mesh("Sorrel_HoodGoldTrim", [
        (0.152, 0.517), (0.156, 0.527), (0.147, 0.527)
    ], center=(0, 0.024, 0), scale_xy=(1.08, 0.92), mat=gold_mat)

    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new("UVMap")
        bc.add_hair_strand(bm, uv, [
            (0.0, -0.098, 0.405),
            (sx * 0.038, -0.094, 0.475),
            (sx * 0.066, -0.074, 0.558),
        ], [0.0085, 0.0095, 0.0095], flat=0.50)
        me = bpy.data.meshes.new(f"Sorrel_GoldVTrim_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        gv = bpy.data.objects.new(f"Sorrel_GoldVTrim_{side}", me)
        bpy.context.collection.objects.link(gv)
        gv.data.materials.append(gold_mat)
        bc.set_smooth(gv)

        # Crisp white pleated lace trim inside V-neck
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new("UVMap")
        bc.add_hair_strand(bm, uv, [
            (sx * 0.005, -0.095, 0.418),
            (sx * 0.032, -0.091, 0.478),
            (sx * 0.056, -0.072, 0.550),
        ], [0.011, 0.012, 0.011], flat=0.35)
        me = bpy.data.meshes.new(f"Sorrel_Lace_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        lc = bpy.data.objects.new(f"Sorrel_Lace_{side}", me)
        bpy.context.collection.objects.link(lc)
        lc.data.materials.append(lace_mat)
        bc.set_smooth(lc)

        bpy.ops.mesh.primitive_torus_add(major_radius=0.050, minor_radius=0.005,
                                         major_segments=24, minor_segments=8,
                                         location=(sx * 0.138, 0.004, 0.420))
        st = bpy.context.active_object
        st.name = f"Sorrel_SleeveGold_{side}"
        st.rotation_euler = (0.0, sx * math.radians(15), 0.0)
        st.data.materials.append(gold_mat)
        bc.set_smooth(st)

    bc.add_faceted_gem("Sorrel_Sapphire_Main", (0.0, -0.100, 0.485), scale=(0.017, 0.010, 0.027), gem_mat=sapph_mat, bezel_mat=gold_mat)
    bc.add_faceted_gem("Sorrel_Sapphire_Drop", (0.0, -0.102, 0.440), scale=(0.010, 0.007, 0.015), gem_mat=sapph_mat, bezel_mat=gold_mat)

    bc.add_lathe_mesh("Sorrel_Belt", [(0.106, 0.090), (0.108, 0.135), (0.102, 0.135)], center=(0, 0, 0), scale_xy=(1.0, 0.80), mat=leather_m)
    bc.add_faceted_gem("Sorrel_BeltClasp", (0.0, -0.090, 0.112), scale=(0.022, 0.010, 0.024), gem_mat=gold_mat)

    return cams

# ===========================================================================
# 4. MIRA (Catgirl)
# ===========================================================================
def build_mira():
    bc.clear_scene()
    cams = bc.setup_locked_scene()

    skin_mat    = bc.make_skin_mat("Mat_Mira_Skin", "skin_mira.png", roughness=0.52, sss=0.22)
    iris_mat    = bc.make_iris_mat("Mat_Mira_Iris", "iris_mira_gold.png")
    hair_mat    = bc.make_hair_mat("Mat_Mira_Hair", "hair_mira_darkbrown.png", roughness=0.44)
    brow_mat    = bc.make_solid_mat("Mat_Mira_Brow", (0.18, 0.09, 0.06, 1.0), roughness=0.58)
    ear_in_mat  = bc.make_solid_mat("Mat_Mira_EarCream", (0.92, 0.82, 0.70, 1.0), roughness=0.82)
    leather_mat = bc.make_textured_pbr("Mat_Mira_Leather", "leather_mira_bodice.png", metallic=0.04, roughness=0.56, bump_str=0.14)
    stitch_mat  = bc.make_solid_mat("Mat_Mira_Stitch", (0.60, 0.42, 0.25, 1.0), roughness=0.65)
    ruffle_mat  = bc.make_white_lace_mat("Mat_Mira_Ruffle")
    gold_mat    = bc.make_gold_mat("Mat_Mira_Gold")
    sapph_mat   = bc.make_sapphire_mat("Mat_Mira_Sapphire")
    lash_mat    = bc.make_dark_lash_mat("Mat_Mira_Lash")
    mouth_mat   = bc.make_mouth_dark_mat("Mat_Mira_Mouth")
    teeth_mat   = bc.make_teeth_mat("Mat_Mira_Teeth")
    tongue_mat  = bc.make_tongue_mat("Mat_Mira_Tongue")

    # Classic cute energetic anime-catgirl head ratio (wider rounder cheeks, large amber eyes, natural neck!)
    cfg = dict(
        z_crown=0.835, z_eye=0.730, z_chin=0.630,
        head_rx=0.096, head_ry=0.098, jaw_taper=0.55, cheek_full=0.009,
        eye_x=0.037, eye_y=-0.084, eye_r=0.0215,
        nose_len=0.028, nose_w=0.009, nose_proj=0.012,
        mouth_z=0.666, mouth_w=0.023, mouth_y=-0.082,
        brow_ridge=0.002, brow_thick=0.0044,
        neck_r=0.037, neck_bot_z=0.525,
        z_shoulder=0.545, shoulder_w=0.140, chest_w=0.120, waist_w=0.094, chest_d=0.088,
        arm_r=0.037, is_female=True, is_brunn=False, is_mira=True
    )

    bc.build_sculpted_head("Mira_Head", cfg, skin_mat, mouth_mat)
    bc.build_eyes_lashes_brows_mouth("Mira", cfg, skin_mat, iris_mat, lash_mat, brow_mat, teeth_mat, tongue_mat)

    # Proud Pointed Brown-and-Cream Furry Cat Ears on Top of Head (tips land ~0.915m = 0.04W!)
    add_cat_ears("Mira", cfg["z_crown"], cfg["head_rx"], hair_mat, ear_in_mat)

    # Long Voluminous Wavy Dark-Brown Hair
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=0.104)
    for v in bm.verts:
        v.co.x *= 1.06
        v.co.y = v.co.y * 1.05 + 0.012
        v.co.z = v.co.z * 0.88 + 0.762
        if v.co.z < 0.748 and v.co.y < -0.02:
            v.co.z = 0.748 + (v.co.z - 0.748) * 0.1
    for f in bm.faces:
        for l in f.loops:
            l[uv].uv = (0.5 + l.vert.co.x * 4.0, (l.vert.co.z - 0.65) * 3.0)

    bangs = [
        (-0.080, -0.056, 0.822, -0.098, -0.072, 0.728, 0.020),
        (-0.052, -0.080, 0.832, -0.062, -0.098, 0.748, 0.020),
        (-0.022, -0.092, 0.836, -0.028, -0.104, 0.752, 0.018),
        ( 0.004, -0.094, 0.836,  0.000, -0.104, 0.748, 0.017),
        ( 0.028, -0.090, 0.834,  0.036, -0.102, 0.752, 0.018),
        ( 0.056, -0.078, 0.828,  0.068, -0.096, 0.748, 0.020),
        ( 0.082, -0.054, 0.820,  0.098, -0.070, 0.728, 0.020),
    ]
    for (x0, y0, z0, x1, y1, z1, r0) in bangs:
        bc.add_hair_strand(bm, uv, [(x0, y0, z0), ((x0+x1)*0.5, (y0+y1)*0.5-0.006, (z0+z1)*0.5+0.008), (x1, y1, z1)],
                           [r0, r0*0.75, 0.002], flat=0.48)

    for k in range(24):
        t = k / 23.0
        ang = (t - 0.5) * math.pi * 1.38
        sx, sy = math.sin(ang), math.cos(ang)
        w1 = 0.018 * math.sin(k * 2.1)
        w2 = 0.020 * math.cos(k * 1.9)
        bc.add_hair_strand(bm, uv, [
            (sx * 0.096, 0.018 + sy * 0.065, 0.815),
            (sx * 0.132 + w1, 0.040 + sy * 0.075, 0.655),
            (sx * 0.165 - w2, 0.068 + sy * 0.085, 0.455),
            (sx * 0.180 + w1, 0.090 + sy * 0.090, 0.245),
            (sx * 0.170 - w2, 0.105 + sy * 0.092, 0.080),
        ], [0.027, 0.030, 0.030, 0.024, 0.004], flat=0.52)

    me = bpy.data.meshes.new("Mira_Hair_Mesh")
    bm.to_mesh(me)
    bm.free()
    hobj = bpy.data.objects.new("Mira_Hair", me)
    bpy.context.collection.objects.link(hobj)
    hobj.data.materials.append(hair_mat)
    bc.set_smooth(hobj)

    # Prominent Gold 5-Petal Star-Flower Hair Clip with Sapphire Center on Mira's LEFT Temple (+X)!
    fx, fy, fz = 0.096, -0.070, 0.790
    for k in range(5):
        ang = (k / 5.0) * 2.0 * math.pi + math.radians(18)
        px = fx + math.cos(ang) * 0.016
        pz = fz + math.sin(ang) * 0.019
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.011, location=(px, fy - 0.005, pz))
        pet = bpy.context.active_object
        pet.name = f"Mira_StarFlowerPetal_{k}"
        pet.scale = (0.45, 0.36, 1.65)
        pet.rotation_euler = (math.radians(8), ang - math.pi/2, math.radians(-26))
        pet.data.materials.append(gold_mat)
        bc.set_smooth(pet)
    bc.add_faceted_gem("Mira_StarFlowerSapphire", (fx + 0.002, fy - 0.012, fz), scale=(0.010, 0.007, 0.010), gem_mat=sapph_mat, bezel_mat=gold_mat)

    bc.add_sculpted_torso_arms("Mira", cfg, skin_mat, sleeve_mat=skin_mat)

    # Dark-Brown Stitched Leather Bodice
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new("UVMap")
    z_levels = [
        (-0.10, 0.106, 0.074),
        (0.06,  0.096, 0.070),
        (0.20,  0.100, 0.076),
        (0.36,  0.122, 0.098),
        (0.45,  0.124, 0.094),
    ]
    segs = 36
    rings = []
    for k, (z, rx, ry) in enumerate(z_levels):
        ring = []
        for i in range(segs):
            a = i / segs * 2 * math.pi
            x = math.sin(a) * rx
            y = -math.cos(a) * ry
            zz = z
            if k == len(z_levels) - 1 and y < 0:
                zz -= 0.088 * math.exp(-(x / 0.056) ** 2)
            if 0.32 < z < 0.46 and y < 0:
                bust = math.exp(-((z - 0.39) / 0.06) ** 2) * math.exp(-((abs(x) - rx * 0.44) / 0.045) ** 2)
                y -= 0.024 * bust
            ring.append(bm.verts.new(Vector((x, y, zz))))
        rings.append(ring)
    for k in range(len(rings) - 1):
        for i in range(segs):
            i2 = (i + 1) % segs
            f = bm.faces.new([rings[k][i], rings[k][i2], rings[k+1][i2], rings[k+1][i]])
            for l, uv_c in zip(f.loops, [(i/segs, k/4), ((i+1)/segs, k/4), ((i+1)/segs, (k+1)/4), (i/segs, (k+1)/4)]):
                l[uv].uv = uv_c
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.008)
    me = bpy.data.meshes.new("Mira_LeatherBodice_Mesh")
    bm.to_mesh(me)
    bm.free()
    bod = bpy.data.objects.new("Mira_LeatherBodice", me)
    bpy.context.collection.objects.link(bod)
    bod.data.materials.append(leather_mat)
    bc.set_smooth(bod)

    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new("UVMap")
        bc.add_hair_strand(bm, uv, [
            (sx * 0.072, -0.088, 0.435),
            (sx * 0.082, -0.045, 0.542),
            (sx * 0.078,  0.045, 0.542),
            (sx * 0.070,  0.078, 0.435),
        ], [0.016, 0.017, 0.017, 0.015], flat=0.35)
        me = bpy.data.meshes.new(f"Mira_Strap_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        st = bpy.data.objects.new(f"Mira_Strap_{side}", me)
        bpy.context.collection.objects.link(st)
        st.data.materials.append(leather_mat)
        bc.set_smooth(st)

        # Raised stitched vertical seam line
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new("UVMap")
        bc.add_hair_strand(bm, uv, [
            (sx * 0.056, -0.096, 0.415),
            (sx * 0.050, -0.086, 0.250),
            (sx * 0.048, -0.076, 0.060),
        ], [0.004, 0.004, 0.004], flat=0.6)
        me = bpy.data.meshes.new(f"Mira_BodiceStitch_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        bs = bpy.data.objects.new(f"Mira_BodiceStitch_{side}", me)
        bpy.context.collection.objects.link(bs)
        bs.data.materials.append(stitch_mat)
        bc.set_smooth(bs)

        # Clean sculpted white ruffled V-neckline ribbon (continuous wavy lace, NOT balls!)
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new("UVMap")
        pts = []
        rads = []
        for k in range(15):
            t = k / 14.0
            rx_r = sx * (0.006 + t * 0.068)
            rz_r = 0.372 + (t ** 1.15) * 0.086 + 0.004 * math.sin(t * math.pi * 8.0)
            ry_r = -0.106 + (t * t) * 0.020 - 0.003 * math.cos(t * math.pi * 8.0)
            pts.append((rx_r, ry_r, rz_r))
            rads.append(0.011)
        bc.add_hair_strand(bm, uv, pts, rads, flat=0.38)
        me = bpy.data.meshes.new(f"Mira_NeckRuffle_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        nr = bpy.data.objects.new(f"Mira_NeckRuffle_{side}", me)
        bpy.context.collection.objects.link(nr)
        nr.data.materials.append(ruffle_mat)
        bc.set_smooth(nr)

        # Leather Arm-Band + Clean Sculpted Pleated White Ruffled Cuffs!
        ax = sx * 0.130
        az = 0.385
        bc.add_lathe_mesh(f"Mira_ArmBand_{side}", [
            (0.039, -0.028), (0.041, -0.024), (0.041, 0.024), (0.039, 0.028)
        ], center=(ax, 0.004, az), segs=22, mat=leather_mat)
        add_pleated_ruffle_ring(f"Mira_ArmRuffleTop_{side}", (ax, 0.004, az + 0.032), 0.039, 0.039, 0.020, 12, 0.007, ruffle_mat)
        add_pleated_ruffle_ring(f"Mira_ArmRuffleBot_{side}", (ax, 0.004, az - 0.032), 0.039, 0.039, 0.020, 12, 0.007, ruffle_mat)

    # Small Sapphire Necklace + Matching Sapphire Bodice Gem
    bpy.ops.mesh.primitive_torus_add(major_radius=0.048, minor_radius=0.0022,
                                     major_segments=28, minor_segments=8, location=(0.0, -0.012, 0.528))
    ch = bpy.context.active_object
    ch.name = "Mira_NecklaceChain"
    ch.rotation_euler = (math.radians(32), 0.0, 0.0)
    ch.data.materials.append(gold_mat)
    bc.set_smooth(ch)
    bc.add_faceted_gem("Mira_NecklaceSapphire", (0.0, -0.068, 0.495), scale=(0.011, 0.007, 0.016), gem_mat=sapph_mat, bezel_mat=gold_mat)
    bc.add_faceted_gem("Mira_BodiceSapphire",   (0.0, -0.112, 0.342), scale=(0.016, 0.010, 0.024), gem_mat=sapph_mat, bezel_mat=gold_mat)

    return cams

BUILDERS = [
    ("hero",   build_hero),
    ("brunn",  build_brunn),
    ("sorrel", build_sorrel),
    ("mira",   build_mira),
]

def main():
    os.makedirs(REND_ROOT, exist_ok=True)
    only = os.environ.get("ONLY_CHARS", "").strip()
    target = set(c.strip() for c in only.split(",") if c.strip()) if only else None
    for char_name, builder in BUILDERS:
        if target and char_name not in target:
            continue
        t0 = time.time()
        print(f"\n=== BUILDING LOCKED BUST v2: {char_name} ===", flush=True)
        cams = builder()
        bc.set_mood("calm")
        bpy.context.scene.camera = cams["Cam_Front"]
        bpy.ops.file.pack_all()
        blend_path = os.path.join(OUT_ROOT, f"{char_name}_locked.blend")
        bpy.ops.wm.save_as_mainfile(filepath=blend_path)
        print(f"Saved {blend_path} ({os.path.getsize(blend_path)} bytes)", flush=True)

        cdir = os.path.join(REND_ROOT, char_name)
        os.makedirs(cdir, exist_ok=True)
        jobs = [
            ("calm",  "Cam_Front",   f"{char_name}-calm.png"),
            ("calm",  "Cam_Left34",  f"{char_name}-calm-left34.png"),
            ("calm",  "Cam_Right34", f"{char_name}-calm-right34.png"),
            ("laugh", "Cam_Front",   f"{char_name}-laugh.png"),
            ("angry", "Cam_Front",   f"{char_name}-angry.png"),
            ("shock", "Cam_Front",   f"{char_name}-shock.png"),
        ]
        for mood, cam_key, fname in jobs:
            bc.set_mood(mood)
            bpy.context.scene.camera = cams[cam_key]
            out_p = os.path.join(cdir, fname)
            bpy.context.scene.render.filepath = out_p
            tr = time.time()
            bpy.ops.render.render(write_still=True)
            print(f"  Rendered {fname} ({mood}/{cam_key}) in {time.time()-tr:.1f}s", flush=True)
        print(f"=== FINISHED {char_name} in {time.time()-t0:.1f}s ===", flush=True)

if __name__ == "__main__":
    main()
