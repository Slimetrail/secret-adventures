import bpy
import os

BASE = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
BLEND = os.path.join(BASE, "mira_locked.blend")
DECAL_DIR = os.path.join(BASE, "textures", "mira_moods")
RENDER_DIR = os.path.join(BASE, "renders-vslice-p5")

bpy.ops.wm.open_mainfile(filepath=BLEND)
scene = bpy.context.scene
scene.eevee.taa_render_samples = 32  # crisp & fast

mesh_obj = bpy.data.objects.get("mira_mesh")
mat = mesh_obj.material_slots[0].material
nt = mat.node_tree
nodes = nt.nodes
links = nt.links

# Remove any previous mood nodes if re-running
for n in list(nodes):
    if n.name.startswith("Mood_"):
        nodes.remove(n)

base_tex = next(n for n in nodes if n.type == "TEX_IMAGE" and n.image and n.image.name.startswith("Image_0"))
hsv_node = nodes.get("Anime_HSV")

# Load & pack happy and angry decals
img_happy = bpy.data.images.load(os.path.join(DECAL_DIR, "mira_face_happy.png"), check_existing=True)
img_happy.pack()
img_angry = bpy.data.images.load(os.path.join(DECAL_DIR, "mira_face_angry.png"), check_existing=True)
img_angry.pack()

# Map Object (X, Z) in [-0.14, +0.14] x [0.43, 0.71] -> UV [0, 1] x [0, 1]
# Note: in Blender Object space, X goes -0.14..+0.14 left-to-right, Z goes 0.43..0.71 bottom-to-top
tc = nodes.new("ShaderNodeTexCoord")
tc.name = "Mood_TexCoord"
tc.location = (-1350, 620)

sep = nodes.new("ShaderNodeSeparateXYZ")
sep.name = "Mood_SepXYZ"
sep.location = (-1160, 620)
links.new(tc.outputs["Object"], sep.inputs["Vector"])

# u = (X + 0.14) / 0.28
mr_u = nodes.new("ShaderNodeMapRange")
mr_u.name = "Mood_MapU"
mr_u.clamp = False
mr_u.location = (-960, 740)
mr_u.inputs["From Min"].default_value = -0.14
mr_u.inputs["From Max"].default_value = 0.14
mr_u.inputs["To Min"].default_value = 0.0
mr_u.inputs["To Max"].default_value = 1.0
links.new(sep.outputs["X"], mr_u.inputs["Value"])

# v = (Z - 0.43) / 0.28
mr_v = nodes.new("ShaderNodeMapRange")
mr_v.name = "Mood_MapV"
mr_v.clamp = False
mr_v.location = (-960, 520)
mr_v.inputs["From Min"].default_value = 0.43
mr_v.inputs["From Max"].default_value = 0.71
mr_v.inputs["To Min"].default_value = 0.0
mr_v.inputs["To Max"].default_value = 1.0
links.new(sep.outputs["Z"], mr_v.inputs["Value"])

comb = nodes.new("ShaderNodeCombineXYZ")
comb.name = "Mood_CombUV"
comb.location = (-760, 660)
links.new(mr_u.outputs["Result"], comb.inputs["X"])
links.new(mr_v.outputs["Result"], comb.inputs["Y"])

# Front-face mask: Y < -0.02 (strictly front of face, never back of head!)
y_lt = nodes.new("ShaderNodeMath")
y_lt.name = "Mood_FrontMask"
y_lt.operation = "LESS_THAN"
y_lt.location = (-760, 440)
y_lt.inputs[1].default_value = -0.02
links.new(sep.outputs["Y"], y_lt.inputs[0])

# Decal Image Texture nodes with CLIP extension (alpha = 0 outside [0, 1]x[0, 1]!)
tex_h = nodes.new("ShaderNodeTexImage")
tex_h.name = "Mood_TexHappy"
tex_h.image = img_happy
tex_h.extension = "CLIP"
tex_h.location = (-560, 820)
links.new(comb.outputs["Vector"], tex_h.inputs["Vector"])

tex_a = nodes.new("ShaderNodeTexImage")
tex_a.name = "Mood_TexAngry"
tex_a.image = img_angry
tex_a.extension = "CLIP"
tex_a.location = (-560, 560)
links.new(comb.outputs["Vector"], tex_a.inputs["Vector"])

# Switchable weight inputs: Mood_WeightHappy (0 or 1), Mood_WeightAngry (0 or 1)
val_h = nodes.new("ShaderNodeValue")
val_h.name = "Mood_WeightHappy"
val_h.outputs[0].default_value = 0.0
val_h.location = (-560, 400)

val_a = nodes.new("ShaderNodeValue")
val_a.name = "Mood_WeightAngry"
val_a.outputs[0].default_value = 0.0
val_a.location = (-560, 300)

# Effective alpha for happy = tex_h.Alpha * front_mask * weight_happy
mul_h1 = nodes.new("ShaderNodeMath")
mul_h1.name = "Mood_MulH1"
mul_h1.operation = "MULTIPLY"
mul_h1.location = (-340, 740)
links.new(tex_h.outputs["Alpha"], mul_h1.inputs[0])
links.new(y_lt.outputs["Value"], mul_h1.inputs[1])

mul_h2 = nodes.new("ShaderNodeMath")
mul_h2.name = "Mood_MulH2"
mul_h2.operation = "MULTIPLY"
mul_h2.location = (-180, 740)
links.new(mul_h1.outputs["Value"], mul_h2.inputs[0])
links.new(val_h.outputs["Value"], mul_h2.inputs[1])

# Effective alpha for angry = tex_a.Alpha * front_mask * weight_angry
mul_a1 = nodes.new("ShaderNodeMath")
mul_a1.name = "Mood_MulA1"
mul_a1.operation = "MULTIPLY"
mul_a1.location = (-340, 520)
links.new(tex_a.outputs["Alpha"], mul_a1.inputs[0])
links.new(y_lt.outputs["Value"], mul_a1.inputs[1])

mul_a2 = nodes.new("ShaderNodeMath")
mul_a2.name = "Mood_MulA2"
mul_a2.operation = "MULTIPLY"
mul_a2.location = (-180, 520)
links.new(mul_a1.outputs["Value"], mul_a2.inputs[0])
links.new(val_a.outputs["Value"], mul_a2.inputs[1])

# Mix Base -> Happy -> Angry -> Anime_HSV
mix_h = nodes.new("ShaderNodeMix")
mix_h.name = "Mood_MixHappy"
mix_h.data_type = "RGBA"
mix_h.location = (-20, 680)
links.new(mul_h2.outputs["Value"], mix_h.inputs["Factor"])
links.new(base_tex.outputs["Color"], mix_h.inputs[6])
links.new(tex_h.outputs["Color"], mix_h.inputs[7])

mix_a = nodes.new("ShaderNodeMix")
mix_a.name = "Mood_MixAngry"
mix_a.data_type = "RGBA"
mix_a.location = (160, 680)
links.new(mul_a2.outputs["Value"], mix_a.inputs["Factor"])
links.new(mix_h.outputs[2], mix_a.inputs[6])
links.new(tex_a.outputs["Color"], mix_a.inputs[7])

# Connect final mood-blended albedo into Anime_HSV
links.new(mix_a.outputs[2], hsv_node.inputs["Color"])

# Save master in calm default state (both weights = 0.0)
scene.camera = bpy.data.objects["Cam_Front"]
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=BLEND, compress=True)
print("[SAVED] mira_locked.blend with 3D Face-ROI Mood Rig (calm/happy/angry)")

# Render Mira Front in calm, happy, angry + Left 3/4 in happy (for Persona 5 staging!)
renders = [
    ("calm", 0.0, 0.0, "Cam_Front", "mira_mood_calm_front.png"),
    ("happy", 1.0, 0.0, "Cam_Front", "mira_mood_happy_front.png"),
    ("angry", 0.0, 1.0, "Cam_Front", "mira_mood_angry_front.png"),
    ("happy", 1.0, 0.0, "Cam_Left34", "mira_mood_happy_left34.png"),
]
for mname, wh, wa, cname, fname in renders:
    val_h.outputs[0].default_value = wh
    val_a.outputs[0].default_value = wa
    scene.camera = bpy.data.objects[cname]
    out_p = os.path.join(RENDER_DIR, fname)
    scene.render.filepath = out_p
    bpy.ops.render.render(write_still=True)
    print(f"[RENDERED] {fname}")

# Reset weights back to calm (0, 0) just in case
val_h.outputs[0].default_value = 0.0
val_a.outputs[0].default_value = 0.0
