import bpy
import os
import math
from mathutils import Vector

BASE = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
GLB_DIR = os.path.join(BASE, "meshy-bases")
DIAG_DIR = os.path.join(BASE, "renders-vslice-p5", "diag")
os.makedirs(DIAG_DIR, exist_ok=True)

for char in ["mira", "sorrel", "hero", "brunn"]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    glb = os.path.join(GLB_DIR, f"{char}.glb")
    bpy.ops.import_scene.gltf(filepath=glb)

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    all_pts = []
    total_verts = 0
    total_polys = 0
    mats = []
    for m in meshes:
        total_verts += len(m.data.vertices)
        total_polys += len(m.data.polygons)
        for corner in m.bound_box:
            all_pts.append(m.matrix_world @ Vector(corner))
        for slot in m.material_slots:
            if slot.material:
                mats.append(slot.material.name)

    min_v = Vector((min(p.x for p in all_pts), min(p.y for p in all_pts), min(p.z for p in all_pts)))
    max_v = Vector((max(p.x for p in all_pts), max(p.y for p in all_pts), max(p.z for p in all_pts)))
    size = max_v - min_v
    center = (min_v + max_v) * 0.5
    print(f"=== {char} ===")
    print(f"  meshes={len(meshes)}, verts={total_verts}, polys={total_polys}, mats={mats}")
    print(f"  min=({min_v.x:.3f}, {min_v.y:.3f}, {min_v.z:.3f}) max=({max_v.x:.3f}, {max_v.y:.3f}, {max_v.z:.3f})")
    print(f"  size=({size.x:.3f}, {size.y:.3f}, {size.z:.3f}) center=({center.x:.3f}, {center.y:.3f}, {center.z:.3f})")

    # Inspect nodes of first material
    for m in meshes:
        for slot in m.material_slots:
            mat = slot.material
            if mat and mat.use_nodes:
                nodes = [(n.type, n.name, getattr(n, "image", None).name if getattr(n, "image", None) else "") for n in mat.node_tree.nodes]
                print(f"  mat {mat.name} nodes: {nodes}")

    # Quick diagnostic render from -Y looking toward +Y (standard Blender front)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 400
    scene.render.resolution_y = 600
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Standard"

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.lens = 65
    cam = bpy.data.objects.new("Cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    dist = max(size.z, size.x) * 2.2
    cam.location = (center.x, center.y - dist, center.z)
    direction = center - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    # World light
    world = bpy.data.worlds.new("W")
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (1, 1, 1, 1)
        bg.inputs[1].default_value = 1.2
    scene.world = world

    scene.render.filepath = os.path.join(DIAG_DIR, f"{char}_diag_front.png")
    bpy.ops.render.render(write_still=True)
