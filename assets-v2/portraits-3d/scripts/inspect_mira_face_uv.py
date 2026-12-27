import bpy
import os
from mathutils import Vector

BASE = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
OUT = os.path.join(BASE, "renders-vslice-p5", "diag")
os.makedirs(OUT, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.join(BASE, "meshy-bases", "mira.glb"))

mesh_obj = [o for o in bpy.context.scene.objects if o.type == "MESH"][0]
mesh = mesh_obj.data
uv_layer = mesh.uv_layers.active.data

# Save Image_0
img = bpy.data.images.get("Image_0")
if img:
    img.filepath_raw = os.path.join(OUT, "mira_albedo_raw.png")
    img.file_format = "PNG"
    img.save()
    print(f"Saved Image_0: {img.size[0]}x{img.size[1]}")

# Find UV bounding box of vertices in the front face region:
# Mira z goes -0.952 to +0.952; face is roughly z in [0.42, 0.72], x in [-0.14, 0.14], y < -0.04
face_uvs = []
for poly in mesh.polygons:
    # check polygon center in world coords
    c = mesh_obj.matrix_world @ poly.center
    n = (mesh_obj.matrix_world.to_3x3() @ poly.normal).normalized()
    if 0.42 <= c.z <= 0.66 and -0.13 <= c.x <= 0.13 and c.y < -0.03 and n.y < -0.2:
        for li in poly.loop_indices:
            uv = uv_layer[li].uv
            face_uvs.append((uv.x, uv.y, c.x, c.z))

print(f"Face UV samples: {len(face_uvs)}")
if face_uvs:
    us = [p[0] for p in face_uvs]
    vs = [p[1] for p in face_uvs]
    print(f"u range: {min(us):.4f} .. {max(us):.4f}")
    print(f"v range: {min(vs):.4f} .. {max(vs):.4f}")
    # Print a few landmark UVs by 3D position (left eye, right eye, mouth)
    for label, tx, tz in [("L_eye", -0.055, 0.565), ("R_eye", 0.055, 0.565), ("nose", 0.0, 0.535), ("mouth", 0.0, 0.495)]:
        best = min(face_uvs, key=lambda p: (p[2]-tx)**2 + (p[3]-tz)**2)
        print(f"  {label}: uv=({best[0]:.4f}, {best[1]:.4f}) at 3d=({best[2]:.3f}, {best[3]:.3f})")
