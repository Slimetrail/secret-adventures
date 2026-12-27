import bpy
import os
import math
from mathutils import Vector

BASE = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
GLB_DIR = os.path.join(BASE, "meshy-bases")
RENDER_DIR = os.path.join(BASE, "renders-vslice-p5")
os.makedirs(RENDER_DIR, exist_ok=True)

# Exact framing config per character (t2943u):
# mira & sorrel: head to just above knee (~3/4 body), 600x900
# hero & brunn: head to waist (half-body), 600x800
CONFIG = {
    "mira": {
        "res": (600, 900),
        "lens": 68.0,
        "z_top": 0.99,
        "z_bot": -0.96,
        "pad_x": 1.06,
        "sat": 1.14,
        "val": 0.96,
        "contrast": 0.08,
        "key_energy": 2.4,
        "rim_energy": 3.0,
    },
    "sorrel": {
        "res": (600, 900),
        "lens": 68.0,
        "z_top": 0.99,
        "z_bot": -0.96,
        "pad_x": 1.06,
        "sat": 1.14,
        "val": 0.97,
        "contrast": 0.07,
        "key_energy": 2.3,
        "rim_energy": 2.8,
    },
    "hero": {
        "res": (600, 800),
        "lens": 68.0,
        "z_top": 0.99,
        "z_bot": -0.54,  # cleanly cut at waist right below leather belt
        "pad_x": 1.08,
        "sat": 1.15,
        "val": 0.96,
        "contrast": 0.10,
        "key_energy": 2.6,
        "rim_energy": 3.4,
    },
    "brunn": {
        "res": (600, 800),
        "lens": 68.0,
        "z_top": 1.00,
        "z_bot": -0.82,  # cleanly cut at waist right below dwarf belt
        "pad_x": 1.06,
        "sat": 1.16,
        "val": 0.95,
        "contrast": 0.10,
        "key_energy": 2.6,
        "rim_energy": 3.2,
    },
}

def enhance_material_anime_3d(mat, sat=1.14, val=0.96, contrast=0.08):
    if not mat or not mat.use_nodes:
        return
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links

    out_node = next((n for n in nodes if n.type == "OUTPUT_MATERIAL"), None)
    bsdf = next((n for n in nodes if n.type == "BSDF_PRINCIPLED"), None)
    base_tex = next((n for n in nodes if n.type == "TEX_IMAGE" and n.image and n.image.name.startswith("Image_0")), None)
    if not (out_node and bsdf and base_tex):
        return

    # Color-grade base texture for crisp anime-painted vibrancy matching Jeremy's t2923u sheets
    hsv = nodes.new("ShaderNodeHueSaturation")
    hsv.name = "Anime_HSV"
    hsv.location = (-450, 350)
    hsv.inputs["Saturation"].default_value = sat
    hsv.inputs["Value"].default_value = val

    bc = nodes.new("ShaderNodeBrightContrast")
    bc.name = "Anime_BC"
    bc.location = (-250, 350)
    bc.inputs["Bright"].default_value = 0.01
    bc.inputs["Contrast"].default_value = contrast

    links.new(base_tex.outputs["Color"], hsv.inputs["Color"])
    links.new(hsv.outputs["Color"], bc.inputs["Color"])

    # Feed graded color into Principled BSDF (tuned to avoid plastic sheen while keeping 3D form)
    links.new(bc.outputs["Color"], bsdf.inputs["Base Color"])
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.35

    # Soft anime cel/toon shading branch: Diffuse -> ShaderToRGB -> smooth 3-tone ColorRamp * graded albedo
    diff = nodes.new("ShaderNodeBsdfDiffuse")
    diff.name = "Anime_Diffuse"
    diff.location = (-400, -150)
    diff.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    # Connect normal map if present
    norm_node = next((n for n in nodes if n.type == "NORMAL_MAP"), None)
    if norm_node:
        norm_node.inputs["Strength"].default_value = 0.55
        links.new(norm_node.outputs["Normal"], diff.inputs["Normal"])

    s2rgb = nodes.new("ShaderNodeShaderToRGB")
    s2rgb.name = "Anime_S2RGB"
    s2rgb.location = (-200, -150)
    links.new(diff.outputs["BSDF"], s2rgb.inputs["Shader"])

    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.name = "Anime_CelRamp"
    ramp.location = (0, -150)
    ramp.color_ramp.interpolation = "LINEAR"
    elts = ramp.color_ramp.elements
    elts[0].position = 0.14
    elts[0].color = (0.56, 0.52, 0.58, 1.0)  # cool-tinted rich anime shadow
    elts[1].position = 0.52
    elts[1].color = (0.98, 0.97, 0.96, 1.0)  # crisp mid-lit tone
    e2 = ramp.color_ramp.elements.new(0.88)
    e2.color = (1.08, 1.06, 1.04, 1.0)       # gentle highlight lift
    links.new(s2rgb.outputs["Color"], ramp.inputs["Fac"])

    mul = nodes.new("ShaderNodeMix")
    mul.name = "Anime_CelMul"
    mul.data_type = "RGBA"
    mul.blend_type = "MULTIPLY"
    mul.location = (280, 150)
    mul.inputs["Factor"].default_value = 1.0
    links.new(bc.outputs["Color"], mul.inputs[6])   # A
    links.new(ramp.outputs["Color"], mul.inputs[7]) # B

    # Subtle anime rim highlight via Layer Weight (Fresnel)
    lw = nodes.new("ShaderNodeLayerWeight")
    lw.name = "Anime_RimLW"
    lw.location = (0, -400)
    lw.inputs["Blend"].default_value = 0.22

    rim_ramp = nodes.new("ShaderNodeValToRGB")
    rim_ramp.name = "Anime_RimRamp"
    rim_ramp.location = (180, -400)
    rim_ramp.color_ramp.elements[0].position = 0.62
    rim_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    rim_ramp.color_ramp.elements[1].position = 0.90
    rim_ramp.color_ramp.elements[1].color = (0.28, 0.25, 0.22, 1.0)
    links.new(lw.outputs["Facing"], rim_ramp.inputs["Fac"])

    rim_add = nodes.new("ShaderNodeMix")
    rim_add.name = "Anime_RimAdd"
    rim_add.data_type = "RGBA"
    rim_add.blend_type = "ADD"
    rim_add.location = (480, 120)
    rim_add.inputs["Factor"].default_value = 0.55
    links.new(mul.outputs[2], rim_add.inputs[6])
    links.new(rim_ramp.outputs["Color"], rim_add.inputs[7])

    emis = nodes.new("ShaderNodeEmission")
    emis.name = "Anime_CelEmis"
    emis.location = (660, 120)
    emis.inputs["Strength"].default_value = 1.0
    links.new(rim_add.outputs[2], emis.inputs["Color"])

    # Blend 68% crisp anime cel-painted shader + 32% Principled 3D PBR depth
    mix_sh = nodes.new("ShaderNodeMixShader")
    mix_sh.name = "Anime_HybridMix"
    mix_sh.location = (880, 220)
    mix_sh.inputs["Fac"].default_value = 0.32
    links.new(emis.outputs["Emission"], mix_sh.inputs[1])
    links.new(bsdf.outputs["BSDF"], mix_sh.inputs[2])
    links.new(mix_sh.outputs["Shader"], out_node.inputs["Surface"])

def add_area_light(name, loc, target, energy, size, color):
    ld = bpy.data.lights.new(name, type="AREA")
    ld.energy = energy
    ld.size = size
    ld.color = color
    lo = bpy.data.objects.new(name, ld)
    bpy.context.scene.collection.objects.link(lo)
    lo.location = Vector(loc)
    direction = Vector(target) - lo.location
    lo.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return lo

def create_camera(name, angle_deg, dist, target_z, lens):
    cd = bpy.data.cameras.new(name)
    cd.lens = lens
    cd.sensor_width = 36.0
    cd.clip_start = 0.05
    cd.clip_end = 100.0
    co = bpy.data.objects.new(name, cd)
    bpy.context.scene.collection.objects.link(co)
    rad = math.radians(angle_deg)
    # angle_deg > 0 orbits camera to +X (character's left -> Left 3/4 view)
    # angle_deg < 0 orbits camera to -X (character's right -> Right 3/4 view)
    x = math.sin(rad) * dist
    y = -math.cos(rad) * dist
    co.location = Vector((x, y, target_z))
    direction = Vector((0.0, 0.0, target_z)) - co.location
    co.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return co

for char, cfg in CONFIG.items():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    glb = os.path.join(GLB_DIR, f"{char}.glb")
    bpy.ops.import_scene.gltf(filepath=glb)

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = cfg["res"][0]
    scene.render.resolution_y = cfg["res"][1]
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.color_depth = "8"
    scene.eevee.taa_render_samples = 64

    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.0

    # World subtle ambient
    world = bpy.data.worlds.new("StudioWorld")
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.95, 0.96, 1.0, 1.0)
        bg.inputs[1].default_value = 0.28
    scene.world = world

    meshes = [o for o in scene.objects if o.type == "MESH"]
    all_pts = []
    for m in meshes:
        m.name = f"{char}_mesh"
        for corner in m.bound_box:
            all_pts.append(m.matrix_world @ Vector(corner))
        for slot in m.material_slots:
            if slot.material:
                enhance_material_anime_3d(slot.material, cfg["sat"], cfg["val"], cfg["contrast"])

    # Compute exact camera distance to fit [z_bot, z_top] vertically AND mesh width horizontally
    z_top = cfg["z_top"]
    z_bot = cfg["z_bot"]
    target_z = 0.5 * (z_top + z_bot)
    span_z = z_top - z_bot
    min_x = min(p.x for p in all_pts)
    max_x = max(p.x for p in all_pts)
    span_x = (max_x - min_x) * cfg["pad_x"]

    res_x, res_y = cfg["res"]
    aspect = res_x / res_y
    sensor_w = 36.0
    # Blender default sensor_fit="AUTO": for portrait (res_y > res_x), sensor_height = 36.0, sensor_width = 36.0 * aspect
    fov_v = 2.0 * math.atan((sensor_w * 0.5) / cfg["lens"])
    fov_h = 2.0 * math.atan((sensor_w * aspect * 0.5) / cfg["lens"])

    dist_v = (span_z * 0.5) / math.tan(fov_v * 0.5)
    dist_h = (span_x * 0.5) / math.tan(fov_h * 0.5)
    # Use dist_v for exact vertical crop, bump slightly only if horizontal would clip
    dist = max(dist_v, dist_h)

    # For hero & brunn (waist-up crop), keep vertical framing locked to z_top by adjusting target_z if dist grew
    if dist > dist_v:
        actual_span_z = 2.0 * dist * math.tan(fov_v * 0.5)
        # Keep top headroom fixed at z_top
        target_z = z_top - actual_span_z * 0.5

    # 3-point anime studio lighting
    add_area_light("KeyLight", (-1.8, -3.2, target_z + 1.4), (0, 0, target_z + 0.15), cfg["key_energy"] * 45.0, 2.2, (1.0, 0.96, 0.92))
    add_area_light("FillLight", (2.2, -2.5, target_z + 0.4), (0, 0, target_z), 38.0, 3.0, (0.88, 0.94, 1.0))
    add_area_light("RimLight", (1.2, 2.4, target_z + 1.3), (0, 0, target_z + 0.2), cfg["rim_energy"] * 40.0, 1.8, (1.0, 0.94, 0.85))

    # Un-mirrored 3-view cameras
    cam_front = create_camera("Cam_Front", 0.0, dist, target_z, cfg["lens"])
    cam_l34 = create_camera("Cam_Left34", 24.0, dist, target_z, cfg["lens"])
    cam_r34 = create_camera("Cam_Right34", -24.0, dist, target_z, cfg["lens"])
    scene.camera = cam_front

    # Pack all images so .blend is 100% self-contained
    bpy.ops.file.pack_all()
    blend_path = os.path.join(BASE, f"{char}_locked.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path, compress=True)
    print(f"[SAVED] {blend_path} (dist={dist:.3f}, target_z={target_z:.3f})")

    # Render Front, Left 3/4, Right 3/4 in calm
    for vname, cam in [("front", cam_front), ("left34", cam_l34), ("right34", cam_r34)]:
        scene.camera = cam
        out_png = os.path.join(RENDER_DIR, f"{char}_calm_{vname}.png")
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print(f"  [RENDERED] {out_png}")

    # For Mira, also render an orthographic 512x512 face calibration map over X in [-0.14, 0.14], Z in [0.43, 0.71]
    if char == "mira":
        cd_o = bpy.data.cameras.new("Cam_FaceOrtho")
        cd_o.type = "ORTHO"
        cd_o.ortho_scale = 0.28  # X in [-0.14, +0.14], Z in [0.57-0.14, 0.57+0.14] = [0.43, 0.71]
        co_o = bpy.data.objects.new("Cam_FaceOrtho", cd_o)
        scene.collection.objects.link(co_o)
        co_o.location = Vector((0.0, -1.5, 0.57))
        co_o.rotation_euler = (math.radians(90.0), 0.0, 0.0)
        scene.camera = co_o
        scene.render.resolution_x = 512
        scene.render.resolution_y = 512
        scene.render.filepath = os.path.join(RENDER_DIR, "diag", "mira_face_ortho_calm.png")
        bpy.ops.render.render(write_still=True)
        print("  [RENDERED] mira_face_ortho_calm.png")
