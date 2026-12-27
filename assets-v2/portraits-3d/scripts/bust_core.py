#!/usr/bin/env python3
"""Core Blender 4.2.3 sculpting, FACS shape-key, material, lighting & camera builders (v2)
for Secret Adventures locked-mesh 3D character busts."""
import bpy, bmesh, math, os
from mathutils import Vector, Matrix, Euler

TEX_DIR = "/workspace/projects/secret-adventures/assets-v2/portraits-3d/textures"

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def load_packed_image(filename):
    path = os.path.join(TEX_DIR, filename)
    img = bpy.data.images.load(path, check_existing=True)
    img.pack()
    return img

def set_smooth(obj):
    if obj.type != 'MESH':
        return
    for p in obj.data.polygons:
        p.use_smooth = True

# ---------------------------------------------------------------------------
# MATERIALS (Stylized-grounded PBR, crisp texture, ZERO plastic over-smoothing)
# ---------------------------------------------------------------------------
def make_skin_mat(name, tex_file, roughness=0.58, sss=0.18):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = load_packed_image(tex_file)

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 95.0
    noise.inputs["Detail"].default_value = 6.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.032
    bump.inputs["Distance"].default_value = 0.002

    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Specular IOR Level"].default_value = 0.34
    if "Subsurface Weight" in bsdf.inputs:
        bsdf.inputs["Subsurface Weight"].default_value = sss
        bsdf.inputs["Subsurface Scale"].default_value = 0.012
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat

def make_iris_mat(name, tex_file):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = load_packed_image(tex_file)
    tex.extension = 'EXTEND'

    bsdf.inputs["Roughness"].default_value = 0.06
    bsdf.inputs["Specular IOR Level"].default_value = 0.80
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.90
        bsdf.inputs["Coat Roughness"].default_value = 0.03
    if "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Strength"].default_value = 0.28
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat

def make_hair_mat(name, tex_file, roughness=0.45):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = load_packed_image(tex_file)

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.14
    bump.inputs["Distance"].default_value = 0.004

    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Specular IOR Level"].default_value = 0.45
    if "Sheen Weight" in bsdf.inputs:
        bsdf.inputs["Sheen Weight"].default_value = 0.25
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex.outputs["Color"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat

def make_textured_pbr(name, tex_file, metallic=0.0, roughness=0.65, bump_str=0.10, sheen=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = load_packed_image(tex_file)
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = bump_str
    bump.inputs["Distance"].default_value = 0.004

    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Sheen Weight" in bsdf.inputs:
        bsdf.inputs["Sheen Weight"].default_value = sheen
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex.outputs["Color"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat

def make_solid_mat(name, rgba, metallic=0.0, roughness=0.5, emission=0.0, coat=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission > 0 and "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = rgba
        bsdf.inputs["Emission Strength"].default_value = emission
    if coat > 0 and "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.05
    return mat

def make_sapphire_mat(name="Mat_Sapphire"):
    return make_solid_mat(name, (0.04, 0.30, 0.92, 1.0), metallic=0.15, roughness=0.06, emission=0.42, coat=1.0)

def make_gold_mat(name="Mat_Gold"):
    return make_solid_mat(name, (0.88, 0.68, 0.22, 1.0), metallic=0.92, roughness=0.25)

def make_bronze_mat(name="Mat_Bronze"):
    return make_solid_mat(name, (0.58, 0.39, 0.17, 1.0), metallic=0.86, roughness=0.34)

def make_dark_lash_mat(name="Mat_Lash"):
    return make_solid_mat(name, (0.03, 0.02, 0.02, 1.0), metallic=0.0, roughness=0.50)

def make_mouth_dark_mat(name="Mat_MouthInterior"):
    return make_solid_mat(name, (0.14, 0.03, 0.04, 1.0), metallic=0.0, roughness=0.85)

def make_teeth_mat(name="Mat_Teeth"):
    return make_solid_mat(name, (0.95, 0.93, 0.88, 1.0), metallic=0.0, roughness=0.20)

def make_tongue_mat(name="Mat_Tongue"):
    return make_solid_mat(name, (0.74, 0.27, 0.30, 1.0), metallic=0.0, roughness=0.45)

def make_white_lace_mat(name="Mat_WhiteLace"):
    return make_solid_mat(name, (0.93, 0.91, 0.87, 1.0), metallic=0.0, roughness=0.75)

# ---------------------------------------------------------------------------
# SCULPTED ANATOMICAL STYLIZED RPG HEAD + STRICT ROI FACS SHAPE KEYS
# ---------------------------------------------------------------------------
def build_sculpted_head(name, cfg, skin_mat, mouth_mat):
    z_eye = cfg["z_eye"]
    z_chin = cfg["z_chin"]
    z_crown = cfg["z_crown"]
    rx = cfg["head_rx"]
    ry = cfg["head_ry"]
    jaw_taper = cfg["jaw_taper"]
    cheek_full = cfg["cheek_full"]
    eye_x = cfg["eye_x"]
    eye_r = cfg["eye_r"]
    nose_len = cfg["nose_len"]
    nose_w = cfg["nose_w"]
    nose_proj = cfg["nose_proj"]
    mouth_z = cfg["mouth_z"]
    mouth_w = cfg["mouth_w"]
    brow_ridge = cfg.get("brow_ridge", 0.006)
    neck_r = cfg["neck_r"]
    neck_bot_z = cfg["neck_bot_z"]

    z_mid = 0.5 * (z_crown + z_chin)
    rz = 0.5 * (z_crown - z_chin)

    n_lon = 72
    n_lat = 52

    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")

    def eval_head(u, v):
        theta = (u - 0.5) * 2.0 * math.pi
        sin_t = math.sin(theta)
        cos_t = math.cos(theta)

        if v < 0.16:
            tn = v / 0.16
            z = neck_bot_z + tn * (z_chin + 0.018 - neck_bot_z)
            r_x = neck_r * (1.10 - 0.10 * tn)
            r_y = neck_r * (1.04 - 0.06 * tn)
            x = r_x * sin_t
            y = -r_y * cos_t + 0.010
            return Vector((x, y, z)), False

        vh = (v - 0.16) / 0.84
        phi = (vh - 0.5) * math.pi
        cos_p = math.cos(phi)
        sin_p = math.sin(phi)

        z = z_mid + rz * sin_p

        lower = max(0.0, -sin_p)
        taper_x = 1.0 - lower * (1.0 - jaw_taper) * (0.65 + 0.35 * max(0.0, cos_t))
        taper_y = 1.0 - lower * 0.18

        upper = max(0.0, sin_p)
        cranium = 1.0 + 0.06 * upper * (1.0 - upper) * 4.0

        x = rx * cos_p * sin_t * taper_x * cranium
        y = -ry * cos_p * cos_t * taper_y * cranium

        front_mask = max(0.0, cos_t) ** 1.5
        chin_g = math.exp(-((z - (z_chin + 0.012)) / 0.022) ** 2) * math.exp(-(x / 0.036) ** 2)
        y -= 0.013 * chin_g * front_mask

        for sx in (-1.0, 1.0):
            cx = sx * (eye_x + 0.018)
            cz = z_eye - 0.024
            cg = math.exp(-(((x - cx) / 0.032) ** 2 + ((z - cz) / 0.024) ** 2))
            y -= cheek_full * cg * front_mask
            x += sx * 0.005 * cg * front_mask

        brow_g = math.exp(-((z - (z_eye + eye_r * 1.15)) / 0.014) ** 2) * math.exp(-(x / (eye_x * 1.65)) ** 2)
        y -= brow_ridge * brow_g * front_mask

        # Clean recessed eye sockets
        for sx in (-1.0, 1.0):
            ex = sx * eye_x
            eg = math.exp(-(((x - ex) / (eye_r * 1.32)) ** 2 + ((z - z_eye) / (eye_r * 1.10)) ** 2))
            y += 0.020 * eg * front_mask

        # Sculpted 3D nose
        if cos_t > 0.25:
            z_nose_top = z_eye + 0.004
            z_nose_tip = z_eye - nose_len
            if z_nose_tip - 0.016 < z < z_nose_top + 0.016:
                t_n = (z_nose_top - z) / max(nose_len, 0.01)
                if 0.0 <= t_n <= 1.05:
                    w_cur = nose_w * (0.45 + 0.55 * min(1.0, t_n))
                    nx_g = math.exp(-(x / w_cur) ** 2)
                    profile = math.sin(min(1.0, t_n) * math.pi * 0.65)
                    y -= nose_proj * profile * nx_g * front_mask
                tip_g = math.exp(-((x / (nose_w * 0.85)) ** 2 + ((z - z_nose_tip) / 0.008) ** 2))
                y -= nose_proj * 0.55 * tip_g * front_mask
                for sx in (-1.0, 1.0):
                    wg = math.exp(-(((x - sx * nose_w * 0.72) / (nose_w * 0.45)) ** 2 + ((z - (z_nose_tip + 0.002)) / 0.006) ** 2))
                    y -= nose_proj * 0.26 * wg * front_mask

        # Sculpted 3D lips + subtle warm calm smile + recessed mouth pocket
        is_mouth_inner = False
        if cos_t > 0.35:
            dx_m = x / mouth_w
            # Gentle upward smile arc in calm!
            smile_arc = 0.0035 * (dx_m ** 2)
            zm_local = mouth_z + smile_arc
            dz_m = (z - zm_local) / 0.0085
            if abs(dx_m) < 1.35 and abs(dz_m) < 2.6:
                cupid = 1.0 - 0.18 * math.exp(-(x / (mouth_w * 0.25)) ** 2)
                ul_g = math.exp(-((dx_m / 0.92) ** 2 + ((z - (zm_local + 0.0050 * cupid)) / 0.0052) ** 2))
                ll_g = math.exp(-((dx_m / 0.86) ** 2 + ((z - (zm_local - 0.0060)) / 0.0058) ** 2))
                y -= (0.0062 * ul_g + 0.0072 * ll_g) * front_mask
                slit_g = math.exp(-((dx_m / 0.88) ** 2 + ((z - zm_local) / 0.0030) ** 2))
                if slit_g > 0.34:
                    y += 0.022 * slit_g * front_mask
                    is_mouth_inner = True

        return Vector((x, y, z)), is_mouth_inner

    grid = []
    inner_flags = []
    for j in range(n_lat):
        v = j / (n_lat - 1)
        row, frow = [], []
        for i in range(n_lon):
            u = i / n_lon
            pt, is_in = eval_head(u, v)
            row.append(bm.verts.new(pt))
            frow.append(is_in)
        grid.append(row)
        inner_flags.append(frow)

    for j in range(n_lat - 1):
        v0, v1 = j / (n_lat - 1), (j + 1) / (n_lat - 1)
        for i in range(n_lon):
            i2 = (i + 1) % n_lon
            u0, u1 = i / n_lon, (i + 1) / n_lon
            vs = [grid[j][i], grid[j][i2], grid[j + 1][i2], grid[j + 1][i]]
            try:
                f = bm.faces.new(vs)
                for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                    loop[uv_layer].uv = uv
            except ValueError:
                pass

    crown_v = bm.verts.new(Vector((0.0, 0.0, z_crown)))
    for i in range(n_lon):
        i2 = (i + 1) % n_lon
        try:
            f = bm.faces.new([grid[-1][i], grid[-1][i2], crown_v])
            for loop in f.loops:
                loop[uv_layer].uv = (0.5, 1.0)
        except ValueError:
            pass

    mesh = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(skin_mat)
    obj.data.materials.append(mouth_mat)

    for poly in obj.data.polygons:
        c = poly.center
        if c.y < -ry * 0.45 and abs(c.x) < mouth_w * 0.90 and abs(c.z - mouth_z) < 0.0050:
            poly.material_index = 1

    set_smooth(obj)

    # FACS Shape Keys (strictly clamped to Front-Face ROI -> 0.000mm drift outside ROI!)
    obj.shape_key_add(name="Basis", from_mix=False)
    sk_laugh = obj.shape_key_add(name="mood_laugh", from_mix=False)
    sk_angry = obj.shape_key_add(name="mood_angry", from_mix=False)
    sk_shock = obj.shape_key_add(name="mood_shock", from_mix=False)

    def roi_mask(co):
        if co.y > -0.025:
            return 0.0
        if abs(co.x) > rx * 0.86:
            return 0.0
        if co.z < z_chin - 0.005 or co.z > z_eye + 0.052:
            return 0.0
        fx = max(0.0, 1.0 - (abs(co.x) / (rx * 0.86)) ** 4)
        fz_top = max(0.0, min(1.0, ((z_eye + 0.052) - co.z) / 0.018))
        fz_bot = max(0.0, min(1.0, (co.z - (z_chin - 0.005)) / 0.014))
        return fx * fz_top * fz_bot

    is_brunn = cfg.get("is_brunn", False)
    is_mira = cfg.get("is_mira", False)

    for idx, v in enumerate(obj.data.vertices):
        co = v.co
        rm = roi_mask(co)
        if rm <= 0.0:
            continue

        dx_m = co.x / (mouth_w * 1.15)
        upper_lip = math.exp(-(dx_m ** 2)) * math.exp(-((co.z - (mouth_z + 0.006)) / 0.009) ** 2)
        lower_lip = math.exp(-(dx_m ** 2)) * math.exp(-((co.z - (mouth_z - 0.006)) / 0.011) ** 2)
        lower_jaw = math.exp(-((co.x / (mouth_w * 1.45)) ** 2)) * math.exp(-((co.z - (mouth_z - 0.016)) / 0.016) ** 2)
        corner_m = (math.exp(-(((abs(co.x) - mouth_w * 0.88) / 0.012) ** 2)) *
                    math.exp(-((co.z - mouth_z) / 0.012) ** 2))
        cheek_w = (math.exp(-(((abs(co.x) - (eye_x + 0.012)) / 0.025) ** 2)) *
                   math.exp(-((co.z - (z_eye - 0.024)) / 0.020) ** 2))
        brow_in = math.exp(-((co.x / 0.022) ** 2)) * math.exp(-((co.z - (z_eye + eye_r * 1.2)) / 0.018) ** 2)
        brow_out = (math.exp(-(((abs(co.x) - eye_x * 1.2) / 0.022) ** 2)) *
                    math.exp(-((co.z - (z_eye + eye_r * 1.2)) / 0.018) ** 2))

        # 1) LAUGH
        dl = Vector((0.0, 0.0, 0.0))
        dl.z += 0.010 * cheek_w
        dl.y -= 0.004 * cheek_w
        dl.x += math.copysign(0.007, co.x) * corner_m
        dl.z += 0.009 * corner_m
        dl.z += 0.006 * upper_lip
        dl.z -= (0.018 if is_brunn else 0.013) * lower_lip
        dl.z -= (0.008 if is_brunn else 0.005) * lower_jaw
        dl.z += 0.003 * (brow_in + brow_out)
        sk_laugh.data[idx].co = co + dl * rm

        # 2) ANGRY
        da = Vector((0.0, 0.0, 0.0))
        da.z -= 0.009 * brow_in
        da.y -= 0.004 * brow_in
        da.z += 0.002 * brow_out
        if is_brunn:
            da.z += 0.007 * upper_lip
            da.z -= 0.018 * lower_lip
            da.z -= 0.008 * lower_jaw
            da.x += math.copysign(0.006, co.x) * corner_m
        elif is_mira:
            da.y -= 0.010 * cheek_w
            da.x += math.copysign(0.006, co.x) * cheek_w
            da.z -= 0.006 * corner_m
            da.y -= 0.003 * (upper_lip + lower_lip)
        else:
            da.z += 0.005 * upper_lip
            da.z -= 0.007 * lower_lip
            da.z -= 0.005 * corner_m
            da.x += math.copysign(0.004, co.x) * corner_m
        sk_angry.data[idx].co = co + da * rm

        # 3) SHOCK
        ds = Vector((0.0, 0.0, 0.0))
        ds.z += 0.009 * (brow_in + brow_out)
        ds.z += 0.004 * upper_lip
        ds.z -= (0.017 if is_brunn else 0.014) * lower_lip
        ds.z -= 0.007 * lower_jaw
        if not is_brunn:
            ds.x -= math.copysign(0.006, co.x) * corner_m
        sk_shock.data[idx].co = co + ds * rm

    return obj

# ---------------------------------------------------------------------------
# EYES + SCULPTED UPPER/LOWER EYELID HOODS + CRISP ANIME LASHES + BROWS + MOUTH
# ---------------------------------------------------------------------------
def build_eyes_lashes_brows_mouth(prefix, cfg, skin_mat, iris_mat, lash_mat, brow_mat, teeth_mat, tongue_mat):
    z_eye = cfg["z_eye"]
    eye_x = cfg["eye_x"]
    eye_y = cfg["eye_y"]
    eye_r = cfg["eye_r"]
    mouth_z = cfg["mouth_z"]
    mouth_w = cfg["mouth_w"]
    mouth_y = cfg["mouth_y"]
    is_brunn = cfg.get("is_brunn", False)
    is_mira = cfg.get("is_mira", False)
    is_female = cfg.get("is_female", False)
    brow_thick = cfg.get("brow_thick", 0.0065)

    created = []

    # 1. Eyeballs (front-projected UV onto large vibrant anime iris)
    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=20, radius=eye_r)
        uv_layer = bm.loops.layers.uv.new("UVMap")
        scale_uv = 0.5 / (eye_r * 0.90)
        for f in bm.faces:
            for loop in f.loops:
                co = loop.vert.co
                if co.y < 0.0:
                    u = 0.5 + co.x * scale_uv
                    v = 0.5 + co.z * scale_uv
                else:
                    u, v = 0.02, 0.02
                loop[uv_layer].uv = (max(0.0, min(1.0, u)), max(0.0, min(1.0, v)))
        me = bpy.data.meshes.new(f"{prefix}_Eye_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        eye = bpy.data.objects.new(f"{prefix}_Eye_{side}", me)
        bpy.context.collection.objects.link(eye)
        eye.location = (sx * eye_x, eye_y, z_eye)
        eye.scale = (1.02, 0.80, 1.04 if is_female else 0.96)
        eye.data.materials.append(iris_mat)
        set_smooth(eye)

        eye.shape_key_add(name="Basis", from_mix=False)
        sk_l = eye.shape_key_add(name="mood_laugh", from_mix=False)
        sk_a = eye.shape_key_add(name="mood_angry", from_mix=False)
        sk_s = eye.shape_key_add(name="mood_shock", from_mix=False)
        for i, v in enumerate(eye.data.vertices):
            sk_l.data[i].co = v.co + Vector((0.0, 0.005, 0.0))
            sk_a.data[i].co = v.co
            sk_s.data[i].co = v.co * 0.95  # slightly smaller iris appearance -> more white sclera in shock!
        created.append(eye)

    # 2. Sculpted Skin UPPER & LOWER EYELID HOODS wrapping snugly over eyeball!
    #    Eliminates bug-eyed stare completely and gives soulful calm, happy closed laugh, fierce angry, wide shock!
    for side, sx in (("R", -1.0), ("L", 1.0)):
        # Upper eyelid shell: covers upper hemisphere down to relaxed lid margin (~+0.32 * eye_r in calm)
        bm = bmesh.new()
        uv_layer = bm.loops.layers.uv.new("UVMap")
        n_u, n_v = 18, 8
        lid_r = eye_r * 1.09
        grid = []
        for j in range(n_v + 1):
            tv = j / n_v  # 0 = lower rim of upper eyelid, 1 = upper brow fold
            row = []
            for i in range(n_u + 1):
                tu = i / n_u  # 0 = inner corner, 1 = outer corner
                az = (tu - 0.5) * math.pi * 1.06
                # Lid rim arch across eye: relaxed natural eyelid covering top ~28% of iris
                rim_el = 0.24 + 0.22 * math.cos(az * 1.1)
                top_el = 1.28
                el = rim_el + tv * (top_el - rim_el)
                px = sx * (eye_x + math.sin(az) * math.cos(el) * lid_r * 1.05)
                py = eye_y - math.cos(az) * math.cos(el) * lid_r * 0.85
                pz = z_eye + math.sin(el) * lid_r * (1.02 if is_female else 0.96)
                row.append(bm.verts.new(Vector((px, py, pz))))
            grid.append(row)
        for j in range(n_v):
            for i in range(n_u):
                f = bm.faces.new([grid[j][i], grid[j][i+1], grid[j+1][i+1], grid[j+1][i]])
                for l in f.loops:
                    l[uv_layer].uv = (0.5, 0.56)
        bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.0025)
        me = bpy.data.meshes.new(f"{prefix}_UpperLid_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        ulid = bpy.data.objects.new(f"{prefix}_UpperLid_{side}", me)
        bpy.context.collection.objects.link(ulid)
        ulid.data.materials.append(skin_mat)
        set_smooth(ulid)

        ulid.shape_key_add(name="Basis", from_mix=False)
        sk_l = ulid.shape_key_add(name="mood_laugh", from_mix=False)
        sk_a = ulid.shape_key_add(name="mood_angry", from_mix=False)
        sk_s = ulid.shape_key_add(name="mood_shock", from_mix=False)
        for i, v in enumerate(ulid.data.vertices):
            co = v.co
            rel_x = ((co.x * sx) - eye_x) / max(eye_r, 0.001)  # -1 inner .. +1 outer
            # How close to the lower eyelid rim (0 at top brow fold, 1 at rim)
            rim_w = max(0.0, min(1.0, (z_eye + eye_r * 1.05 - co.z) / max(eye_r * 0.95, 0.001)))
            # Laugh: close eyelid fully down over eye into joyful curved smile!
            sk_l.data[i].co = co + Vector((0.0, -0.003 * rim_w, -eye_r * 0.92 * rim_w))
            # Angry: lower lid rim sharply downward at inner corner (fierce glare!)
            sk_a.data[i].co = co + Vector((0.0, -0.002 * rim_w, -eye_r * (0.42 - 0.30 * rel_x) * rim_w))
            # Shock: lift lid rim high up to expose white sclera!
            sk_s.data[i].co = co + Vector((0.0, 0.001 * rim_w, eye_r * 0.38 * rim_w))
        created.append(ulid)

        # Lower eyelid rim (softly frames bottom of iris, pushes up in laugh!)
        bm = bmesh.new()
        uv_layer = bm.loops.layers.uv.new("UVMap")
        grid = []
        for j in range(6):
            tv = j / 5.0  # 0 = cheek blend, 1 = lower lash rim
            row = []
            for i in range(n_u + 1):
                tu = i / n_u
                az = (tu - 0.5) * math.pi * 1.02
                rim_el = -0.32 - 0.14 * math.cos(az * 1.1)
                bot_el = -1.10
                el = bot_el + tv * (rim_el - bot_el)
                px = sx * (eye_x + math.sin(az) * math.cos(el) * lid_r * 1.04)
                py = eye_y - math.cos(az) * math.cos(el) * lid_r * 0.84
                pz = z_eye + math.sin(el) * lid_r * (1.00 if is_female else 0.95)
                row.append(bm.verts.new(Vector((px, py, pz))))
            grid.append(row)
        for j in range(5):
            for i in range(n_u):
                f = bm.faces.new([grid[j][i], grid[j][i+1], grid[j+1][i+1], grid[j+1][i]])
                for l in f.loops:
                    l[uv_layer].uv = (0.5, 0.48)
        bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.0022)
        me = bpy.data.meshes.new(f"{prefix}_LowerLid_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        llid = bpy.data.objects.new(f"{prefix}_LowerLid_{side}", me)
        bpy.context.collection.objects.link(llid)
        llid.data.materials.append(skin_mat)
        set_smooth(llid)

        llid.shape_key_add(name="Basis", from_mix=False)
        sk_l = llid.shape_key_add(name="mood_laugh", from_mix=False)
        sk_a = llid.shape_key_add(name="mood_angry", from_mix=False)
        sk_s = llid.shape_key_add(name="mood_shock", from_mix=False)
        for i, v in enumerate(llid.data.vertices):
            co = v.co
            rim_w = max(0.0, min(1.0, (co.z - (z_eye - eye_r * 1.05)) / max(eye_r * 0.80, 0.001)))
            sk_l.data[i].co = co + Vector((0.0, -0.003 * rim_w, eye_r * 0.55 * rim_w))
            sk_a.data[i].co = co + Vector((0.0, -0.0015 * rim_w, eye_r * 0.24 * rim_w))
            sk_s.data[i].co = co + Vector((0.0, 0.0, -eye_r * 0.16 * rim_w))
        created.append(llid)

        # 3. Crisp Dark Upper Eyeliner / Lash Curve hugging the exact upper lid margin!
        bm = bmesh.new()
        segs = 18
        thick = 0.0048 if is_female else 0.0034
        verts_top, verts_bot = [], []
        for k in range(segs + 1):
            t = k / segs
            az = (t - 0.5) * math.pi * 1.02
            rim_el = 0.24 + 0.22 * math.cos(az * 1.1)
            lx = sx * (eye_x + math.sin(az) * math.cos(rim_el) * lid_r * 1.06)
            ly = eye_y - math.cos(az) * math.cos(rim_el) * lid_r * 0.88 - 0.0020
            lz = z_eye + math.sin(rim_el) * lid_r * (1.02 if is_female else 0.96)
            wing = (0.0050 if is_female else 0.0012) * (t ** 3)
            vt = bm.verts.new(Vector((lx + sx * wing, ly, lz + thick * (0.55 + 0.55 * math.sin(t * math.pi)))))
            vb = bm.verts.new(Vector((lx + sx * wing * 0.4, ly - 0.001, lz - thick * 0.28)))
            verts_top.append(vt)
            verts_bot.append(vb)
        for k in range(segs):
            bm.faces.new([verts_bot[k], verts_bot[k+1], verts_top[k+1], verts_top[k]])
        bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.0030)
        me = bpy.data.meshes.new(f"{prefix}_Lash_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        lash = bpy.data.objects.new(f"{prefix}_Lash_{side}", me)
        bpy.context.collection.objects.link(lash)
        lash.data.materials.append(lash_mat)
        set_smooth(lash)

        lash.shape_key_add(name="Basis", from_mix=False)
        sk_l = lash.shape_key_add(name="mood_laugh", from_mix=False)
        sk_a = lash.shape_key_add(name="mood_angry", from_mix=False)
        sk_s = lash.shape_key_add(name="mood_shock", from_mix=False)
        for i, v in enumerate(lash.data.vertices):
            co = v.co
            rel_x = ((co.x * sx) - eye_x) / max(eye_r, 0.001)
            # Laugh: joyful upward-curved '^' closed smiling crescent!
            crescent = 1.0 - 0.90 * (rel_x ** 2)
            sk_l.data[i].co = co + Vector((0.0, -0.0035, -eye_r * 0.52 + eye_r * 0.30 * crescent))
            # Angry: sharp V-slant matching upper lid
            sk_a.data[i].co = co + Vector((0.0, -0.0020, -eye_r * (0.42 - 0.30 * rel_x)))
            # Shock: high wide lift matching upper lid
            sk_s.data[i].co = co + Vector((0.0, -0.0010, eye_r * 0.38))
        created.append(lash)

    # 4. Expressive 3D Sculpted Eyebrows
    for side, sx in (("R", -1.0), ("L", 1.0)):
        bm = bmesh.new()
        segs = 14
        ring_n = 8
        rings = []
        brow_z0 = z_eye + eye_r * (1.20 if is_female else 1.12)
        for k in range(segs + 1):
            t = k / segs
            bx = sx * (eye_x * 0.40 + t * eye_r * 2.10)
            arch = math.sin(t * math.pi * 0.88)
            bz = brow_z0 + (0.006 if is_female else 0.004) * arch - 0.003 * (t ** 2)
            by = eye_y - eye_r * 0.72 + 0.015 * (t ** 1.8) - 0.005
            rad = brow_thick * (0.45 + 0.55 * math.sin(t * math.pi * 0.85 + 0.15)) * (1.15 - 0.55 * t)
            ring = []
            for m in range(ring_n):
                a = m / ring_n * 2 * math.pi
                ring.append(bm.verts.new(Vector((bx, by + math.cos(a) * rad * 0.7, bz + math.sin(a) * rad))))
            rings.append(ring)
        for k in range(segs):
            for m in range(ring_n):
                m2 = (m + 1) % ring_n
                bm.faces.new([rings[k][m], rings[k][m2], rings[k+1][m2], rings[k+1][m]])
        bm.faces.new(rings[0][::-1])
        bm.faces.new(rings[-1])
        me = bpy.data.meshes.new(f"{prefix}_Brow_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        brow = bpy.data.objects.new(f"{prefix}_Brow_{side}", me)
        bpy.context.collection.objects.link(brow)
        brow.data.materials.append(brow_mat)
        set_smooth(brow)

        brow.shape_key_add(name="Basis", from_mix=False)
        sk_l = brow.shape_key_add(name="mood_laugh", from_mix=False)
        sk_a = brow.shape_key_add(name="mood_angry", from_mix=False)
        sk_s = brow.shape_key_add(name="mood_shock", from_mix=False)
        for i, v in enumerate(brow.data.vertices):
            co = v.co
            t = max(0.0, min(1.0, ((co.x * sx) - eye_x * 0.40) / max(eye_r * 2.10, 0.001)))
            sk_l.data[i].co = co + Vector((0.0, 0.0, 0.007 * math.sin(t * math.pi * 0.85 + 0.15)))
            sk_a.data[i].co = co + Vector((-sx * 0.004 * (1.0 - t), -0.004 * (1.0 - t), -0.016 * (1.0 - t) + 0.005 * t))
            sk_s.data[i].co = co + Vector((0.0, -0.001, 0.014 * (0.65 + 0.35 * math.sin(t * math.pi))))
        created.append(brow)

    # 5. Sculpted Interior Teeth & Tongue
    def make_teeth_arc(tname, z_off, h, fangs=False):
        bm = bmesh.new()
        segs = 12
        r_arc = mouth_w * 0.86
        v_top, v_bot = [], []
        for k in range(segs + 1):
            t = (k / segs - 0.5) * 2.0
            ang = t * 1.05
            tx = math.sin(ang) * r_arc
            ty = mouth_y + (1.0 - math.cos(ang)) * r_arc * 0.65 + 0.004
            fang_drop = 0.0038 if (fangs and abs(abs(t) - 0.48) < 0.16) else 0.0
            v_top.append(bm.verts.new(Vector((tx, ty, mouth_z + z_off + h * 0.5))))
            v_bot.append(bm.verts.new(Vector((tx, ty, mouth_z + z_off - h * 0.5 - fang_drop))))
        for k in range(segs):
            bm.faces.new([v_bot[k], v_bot[k+1], v_top[k+1], v_top[k]])
        bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.003)
        me = bpy.data.meshes.new(tname + "_Mesh")
        bm.to_mesh(me)
        bm.free()
        obj = bpy.data.objects.new(tname, me)
        bpy.context.collection.objects.link(obj)
        obj.data.materials.append(teeth_mat)
        set_smooth(obj)
        return obj

    teeth_u = make_teeth_arc(f"{prefix}_TeethUpper", 0.0025, 0.0065, fangs=is_mira)
    teeth_l = make_teeth_arc(f"{prefix}_TeethLower", -0.0055, 0.0055, fangs=False)

    for tobj, is_up in ((teeth_u, True), (teeth_l, False)):
        tobj.shape_key_add(name="Basis", from_mix=False)
        sk_l = tobj.shape_key_add(name="mood_laugh", from_mix=False)
        sk_a = tobj.shape_key_add(name="mood_angry", from_mix=False)
        sk_s = tobj.shape_key_add(name="mood_shock", from_mix=False)
        for i, v in enumerate(tobj.data.vertices):
            if is_up:
                sk_l.data[i].co = v.co + Vector((0.0, -0.0035, 0.0018))
                sk_a.data[i].co = v.co + Vector((0.0, -0.0035 if not is_mira else 0.006, 0.0015))
                sk_s.data[i].co = v.co + Vector((0.0, -0.0015, 0.0012))
            else:
                sk_l.data[i].co = v.co + Vector((0.0, -0.0025, -0.011 if is_brunn else -0.007))
                sk_a.data[i].co = v.co + Vector((0.0, -0.0025 if not is_mira else 0.006, -0.010 if is_brunn else -0.001))
                sk_s.data[i].co = v.co + Vector((0.0, 0.001, -0.011))
        created.append(tobj)

    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=mouth_w * 0.55)
    for v in bm.verts:
        v.co.y *= 0.7
        v.co.z *= 0.35
        v.co += Vector((0.0, mouth_y + 0.010, mouth_z - 0.005))
    me = bpy.data.meshes.new(f"{prefix}_Tongue_Mesh")
    bm.to_mesh(me)
    bm.free()
    tongue = bpy.data.objects.new(f"{prefix}_Tongue", me)
    bpy.context.collection.objects.link(tongue)
    tongue.data.materials.append(tongue_mat)
    set_smooth(tongue)
    tongue.shape_key_add(name="Basis", from_mix=False)
    sk_l = tongue.shape_key_add(name="mood_laugh", from_mix=False)
    sk_a = tongue.shape_key_add(name="mood_angry", from_mix=False)
    sk_s = tongue.shape_key_add(name="mood_shock", from_mix=False)
    for i, v in enumerate(tongue.data.vertices):
        sk_l.data[i].co = v.co + Vector((0.0, -0.003, -0.005))
        sk_a.data[i].co = v.co + Vector((0.0, -0.002, -0.006 if is_brunn else 0.0))
        sk_s.data[i].co = v.co + Vector((0.0, 0.0, -0.006))
    created.append(tongue)

    return created

# ---------------------------------------------------------------------------
# HAIR LOCKS, BRAIDS, LATHE, GEMS, TORSO & NATURAL ROUNDED SHOULDERS/ARMS
# ---------------------------------------------------------------------------
def add_hair_strand(bm, uv_layer, pts, radii, flat=0.52, ridge=0.22):
    n_seg = len(pts)
    profile_n = 6
    rings = []
    for k in range(n_seg):
        p = Vector(pts[k])
        if k == 0:
            tan = (Vector(pts[1]) - p).normalized()
        elif k == n_seg - 1:
            tan = (p - Vector(pts[k - 1])).normalized()
        else:
            tan = (Vector(pts[k + 1]) - Vector(pts[k - 1])).normalized()
        ref = Vector((0, 1, 0)) if abs(tan.y) < 0.85 else Vector((1, 0, 0))
        side = tan.cross(ref).normalized()
        out = side.cross(tan).normalized()
        r = radii[k]
        ring = []
        for m in range(profile_n):
            a = m / profile_n * 2 * math.pi
            cs, sn = math.cos(a), math.sin(a)
            w = r * cs
            d = r * flat * sn * (1.0 + ridge * (1.0 - abs(cs)))
            ring.append(bm.verts.new(p + side * w + out * d))
        rings.append(ring)

    for k in range(n_seg - 1):
        v0, v1 = k / max(1, n_seg - 1), (k + 1) / max(1, n_seg - 1)
        for m in range(profile_n):
            m2 = (m + 1) % profile_n
            u0, u1 = m / profile_n, (m + 1) / profile_n
            f = bm.faces.new([rings[k][m], rings[k][m2], rings[k+1][m2], rings[k+1][m]])
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv
    tip = bm.verts.new(Vector(pts[-1]))
    for m in range(profile_n):
        m2 = (m + 1) % profile_n
        f = bm.faces.new([rings[-1][m], rings[-1][m2], tip])
        for loop in f.loops:
            loop[uv_layer].uv = (0.5, 1.0)

def add_rope_braid(bm, uv_layer, p_start, p_end, radius, turns=3.5, steps=36):
    p0, p1 = Vector(p_start), Vector(p_end)
    axis = (p1 - p0).normalized()
    ref = Vector((0, 1, 0)) if abs(axis.y) < 0.85 else Vector((1, 0, 0))
    u_ax = axis.cross(ref).normalized()
    v_ax = axis.cross(u_ax).normalized()
    for strand in range(3):
        phase = strand * (2.0 * math.pi / 3.0)
        pts, rads = [], []
        for s in range(steps + 1):
            t = s / steps
            ang = t * turns * 2.0 * math.pi + phase
            br = radius * (1.05 - 0.18 * t)
            center = p0.lerp(p1, t)
            offset = u_ax * (math.cos(ang) * br * 0.62) + v_ax * (math.sin(ang) * br * 0.48)
            pts.append(center + offset)
            rads.append(br * 0.56)
        add_hair_strand(bm, uv_layer, pts, rads, flat=0.88, ridge=0.10)

def add_lathe_mesh(name, profile_rz, center=(0, 0, 0), segs=32, scale_xy=(1.0, 1.0), mat=None):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    cx, cy, cz = center
    sx, sy = scale_xy
    rings = []
    for k, (r, z) in enumerate(profile_rz):
        ring = []
        for i in range(segs):
            a = i / segs * 2 * math.pi
            ring.append(bm.verts.new(Vector((cx + math.cos(a) * r * sx, cy + math.sin(a) * r * sy, cz + z))))
        rings.append(ring)
    n_r = len(rings)
    for k in range(n_r - 1):
        v0, v1 = k / max(1, n_r - 1), (k + 1) / max(1, n_r - 1)
        for i in range(segs):
            i2 = (i + 1) % segs
            f = bm.faces.new([rings[k][i], rings[k][i2], rings[k+1][i2], rings[k+1][i]])
            u0, u1 = i / segs, (i + 1) / segs
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv
    me = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    set_smooth(obj)
    return obj

def add_faceted_gem(name, location, scale=(0.014, 0.008, 0.020), rot=(0, 0, 0), gem_mat=None, bezel_mat=None):
    bm = bmesh.new()
    v_top = bm.verts.new((0, -1.0, 0))
    v_bot = bm.verts.new((0, 0.7, 0))
    ring = [
        bm.verts.new((0.0, -0.25, 1.0)),
        bm.verts.new((0.82, -0.25, 0.42)),
        bm.verts.new((0.82, -0.25, -0.42)),
        bm.verts.new((0.0, -0.25, -1.0)),
        bm.verts.new((-0.82, -0.25, -0.42)),
        bm.verts.new((-0.82, -0.25, 0.42)),
    ]
    n = len(ring)
    for i in range(n):
        i2 = (i + 1) % n
        bm.faces.new([v_top, ring[i], ring[i2]])
        bm.faces.new([v_bot, ring[i2], ring[i]])
    me = bpy.data.meshes.new(name + "_Mesh")
    bm.to_mesh(me)
    bm.free()
    gem = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(gem)
    gem.location = location
    gem.scale = scale
    gem.rotation_euler = rot
    if gem_mat:
        gem.data.materials.append(gem_mat)
    objs = [gem]

    if bezel_mat:
        bpy.ops.mesh.primitive_torus_add(
            major_radius=1.02, minor_radius=0.18,
            major_segments=24, minor_segments=10,
            location=location
        )
        bez = bpy.context.active_object
        bez.name = name + "_Bezel"
        bez.rotation_euler = (math.radians(90) + rot[0], rot[1], rot[2])
        bez.scale = (scale[0] * 1.05, scale[2] * 1.05, scale[1] * 1.3)
        bez.data.materials.append(bezel_mat)
        set_smooth(bez)
        objs.append(bez)
    return objs

def add_sculpted_torso_arms(prefix, cfg, body_mat, sleeve_mat=None):
    """Sculpted waist-up anatomical torso + smooth rounded deltoid shoulders + naturally angled arms."""
    z_sh = cfg["z_shoulder"]
    sh_w = cfg["shoulder_w"]
    chest_w = cfg["chest_w"]
    waist_w = cfg["waist_w"]
    chest_d = cfg["chest_d"]
    is_female = cfg.get("is_female", False)

    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    z_levels = [
        (-0.10, waist_w * 1.08, chest_d * 0.78),
        (0.06,  waist_w * 0.96, chest_d * 0.74),
        (0.20,  waist_w * 1.00, chest_d * 0.80),
        (0.35,  chest_w * 0.98, chest_d * (1.08 if is_female else 0.98)),
        (0.46,  chest_w * 1.04, chest_d * (1.02 if is_female else 1.04)),
        (z_sh - 0.015, sh_w * 0.86, chest_d * 0.84),
        (z_sh + 0.025, sh_w * 0.56, chest_d * 0.65),
        (z_sh + 0.060, cfg["neck_r"] * 1.18, cfg["neck_r"] * 1.10),
    ]
    segs = 40
    rings = []
    for k, (z, rx, ry) in enumerate(z_levels):
        ring = []
        for i in range(segs):
            a = i / segs * 2 * math.pi
            x = math.sin(a) * rx
            y = -math.cos(a) * ry
            if is_female and 0.30 < z < 0.46 and y < 0:
                bust = math.exp(-((z - 0.38) / 0.06) ** 2) * math.exp(-((abs(x) - rx * 0.44) / 0.045) ** 2)
                y -= 0.024 * bust
            ring.append(bm.verts.new(Vector((x, y, z))))
        rings.append(ring)
    for k in range(len(rings) - 1):
        v0, v1 = k / (len(rings) - 1), (k + 1) / (len(rings) - 1)
        for i in range(segs):
            i2 = (i + 1) % segs
            f = bm.faces.new([rings[k][i], rings[k][i2], rings[k+1][i2], rings[k+1][i]])
            u0, u1 = i / segs, (i + 1) / segs
            for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                loop[uv_layer].uv = uv
    me = bpy.data.meshes.new(f"{prefix}_Torso_Mesh")
    bm.to_mesh(me)
    bm.free()
    torso = bpy.data.objects.new(f"{prefix}_Torso", me)
    bpy.context.collection.objects.link(torso)
    torso.data.materials.append(body_mat)
    set_smooth(torso)

    arms = []
    arm_r = cfg.get("arm_r", 0.044)
    a_mat = sleeve_mat if sleeve_mat else body_mat
    for side, sx in (("R", -1.0), ("L", 1.0)):
        # Smooth rounded deltoid shoulder cap blending cleanly into torso!
        bpy.ops.mesh.primitive_uv_sphere_add(
            segments=20, ring_count=14, radius=arm_r * 1.16,
            location=(sx * (sh_w * 0.78), 0.004, z_sh - 0.025)
        )
        delt = bpy.context.active_object
        delt.name = f"{prefix}_Deltoid_{side}"
        delt.scale = (1.05, 1.05, 1.12)
        delt.data.materials.append(a_mat)
        set_smooth(delt)
        arms.append(delt)

        # Naturally angled, gracefully tapered arm (angled gently outward at elbow!)
        bm = bmesh.new()
        uv_layer = bm.loops.layers.uv.new("UVMap")
        arm_pts = [
            (sx * (sh_w * 0.78), 0.004, z_sh - 0.025, arm_r * 1.06),
            (sx * (sh_w * 0.90), 0.006, z_sh - 0.120, arm_r * 0.94),
            (sx * (sh_w * 0.97), 0.000, z_sh - 0.270, arm_r * 0.84),
            (sx * (sh_w * 1.00), -0.012, z_sh - 0.440, arm_r * 0.76),
            (sx * (sh_w * 0.98), -0.022, -0.10,        arm_r * 0.72),
        ]
        asegs = 22
        arings = []
        for (ax, ay, az, ar) in arm_pts:
            r = []
            for i in range(asegs):
                a = i / asegs * 2 * math.pi
                r.append(bm.verts.new(Vector((ax + math.cos(a) * ar, ay + math.sin(a) * ar, az))))
            arings.append(r)
        for k in range(len(arings) - 1):
            v0, v1 = k / (len(arings) - 1), (k + 1) / (len(arings) - 1)
            for i in range(asegs):
                i2 = (i + 1) % asegs
                f = bm.faces.new([arings[k][i], arings[k][i2], arings[k+1][i2], arings[k+1][i]])
                u0, u1 = i / asegs, (i + 1) / asegs
                for loop, uv in zip(f.loops, [(u0, v0), (u1, v0), (u1, v1), (u0, v1)]):
                    loop[uv_layer].uv = uv
        me = bpy.data.meshes.new(f"{prefix}_Arm_{side}_Mesh")
        bm.to_mesh(me)
        bm.free()
        arm = bpy.data.objects.new(f"{prefix}_Arm_{side}", me)
        bpy.context.collection.objects.link(arm)
        arm.data.materials.append(a_mat)
        set_smooth(arm)
        arms.append(arm)
    return [torso] + arms

# ---------------------------------------------------------------------------
# LOCKED CAMERAS, LIGHTING RIG & RENDER SETTINGS (Spec §1.2 - §1.4)
# ---------------------------------------------------------------------------
def setup_locked_scene():
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.samples = 48
    s.cycles.use_denoising = True
    s.cycles.seed = 42
    s.cycles.use_animated_seed = False
    s.cycles.max_bounces = 6
    s.cycles.diffuse_bounces = 3
    s.cycles.glossy_bounces = 3
    s.cycles.transparent_max_bounces = 4

    s.render.resolution_x = 600
    s.render.resolution_y = 1200
    s.render.resolution_percentage = 100
    s.render.film_transparent = True
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA'
    s.render.image_settings.color_depth = '8'
    s.render.use_motion_blur = False

    s.view_settings.view_transform = 'AgX'
    try:
        s.view_settings.look = 'AgX - Punchy'
    except Exception:
        s.view_settings.look = 'None'
    s.view_settings.exposure = 0.15
    s.view_settings.gamma = 1.0

    world = bpy.data.worlds.new("Locked_World")
    s.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.14, 0.12, 0.18, 1.0)
    bg.inputs["Strength"].default_value = 0.25

    target = bpy.data.objects.new("Rig_LookTarget", None)
    bpy.context.collection.objects.link(target)
    target.location = (0.0, 0.0, 0.430)

    # Distance 1.24 m gives ~0.525 m width & ~1.05 m height -> generous >=24px side/top margins!
    D = 1.24
    cams = {}
    for cname, az_deg in (("Cam_Front", 0.0), ("Cam_Left34", -26.0), ("Cam_Right34", 26.0)):
        az = math.radians(az_deg)
        cam_data = bpy.data.cameras.new(cname)
        cam_data.lens = 85.0
        cam_data.sensor_width = 36.0
        cam_data.sensor_fit = 'HORIZONTAL'
        cam_data.clip_start = 0.1
        cam_data.clip_end = 100.0
        cam_obj = bpy.data.objects.new(cname, cam_data)
        bpy.context.collection.objects.link(cam_obj)
        cam_obj.location = (D * math.sin(az), -D * math.cos(az), 0.430)
        direction = target.location - cam_obj.location
        cam_obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
        cams[cname] = cam_obj
    s.camera = cams["Cam_Front"]

    light_root = bpy.data.objects.new("Rig_LightRoot", None)
    bpy.context.collection.objects.link(light_root)

    def add_area(lname, loc, energy, size, color):
        ld = bpy.data.lights.new(lname, type='AREA')
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(lname, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = loc
        lo.rotation_euler = (Vector((0.0, 0.0, 0.56)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        lo.parent = light_root
        return lo

    add_area("Light_Key",  (-0.95, -1.38, 1.35), 110.0, 1.0, (1.00, 0.96, 0.91))
    add_area("Light_Fill", (1.15,  -1.38, 0.80),  44.0, 2.0, (0.88, 0.93, 1.00))
    add_area("Light_Rim",  (0.78,   1.18, 1.48),  90.0, 0.65,(1.00, 0.88, 0.72))
    add_area("Light_Back", (-0.45,  1.22, 1.55),  42.0, 0.85,(0.90, 0.94, 1.00))

    return cams

def set_mood(mood_name):
    for obj in bpy.data.objects:
        if obj.type == 'MESH' and obj.data.shape_keys:
            for kb in obj.data.shape_keys.key_blocks:
                if kb.name == "Basis":
                    continue
                kb.value = 1.0 if kb.name == f"mood_{mood_name}" else 0.0
    bpy.context.view_layer.update()
