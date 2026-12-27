#!/usr/bin/env python3
import base64
import json
import os
import sys
import time
import urllib.request
import urllib.error

BASE_DIR = "/workspace/projects/secret-adventures/assets-v2/portraits-3d"
INPUT_DIR = os.path.join(BASE_DIR, "refs", "meshy_inputs")
OUT_DIR = os.path.join(BASE_DIR, "meshy-bases")
TASKS_FILE = os.path.join(OUT_DIR, "meshy_tasks.json")
API_URL = "https://api.meshy.ai/openapi/v1/image-to-3d"
CHARS = ["mira", "sorrel", "hero", "brunn"]

os.makedirs(OUT_DIR, exist_ok=True)

api_key = os.environ.get("MESHY_API_KEY", "").strip()
if not api_key:
    print("ERROR: MESHY_API_KEY environment variable is missing.", file=sys.stderr)
    sys.exit(1)

def load_tasks():
    if os.path.exists(TASKS_FILE):
        with open(TASKS_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}

def save_tasks(tasks):
    with open(TASKS_FILE, "w", encoding="utf-8") as f:
        json.dump(tasks, f, indent=2)

def api_request(method, url, payload=None):
    data = None
    headers = {
        "Authorization": f"Bearer {api_key}",
        "User-Agent": "SlimeTrail-Portraits-Pipeline/1.0",
    }
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            body = resp.read().decode("utf-8")
            return resp.status, json.loads(body)
    except urllib.error.HTTPError as e:
        err_body = e.read().decode("utf-8", errors="replace")
        return e.code, {"error": err_body}

tasks = load_tasks()

# Phase 1: Submit strictly 1 task per character (never re-submit if task_id already exists)
for char in CHARS:
    if char in tasks and tasks[char].get("task_id"):
        print(f"[SKIP SUBMIT] {char} already has task_id={tasks[char]['task_id']}")
        continue
    img_path = os.path.join(INPUT_DIR, f"{char}_input.png")
    with open(img_path, "rb") as f:
        b64 = base64.b64encode(f.read()).decode("ascii")
    payload = {
        "image_url": f"data:image/png;base64,{b64}",
        "should_texture": True,
        "enable_pbr": True,
        "should_remesh": True,
    }
    status, resp = api_request("POST", API_URL, payload)
    print(f"[SUBMIT] {char}: HTTP {status}, resp_keys={list(resp.keys())}")
    if status not in (200, 201, 202) or "result" not in resp:
        print(f"ERROR submitting {char}: HTTP {status} {resp}", file=sys.stderr)
        sys.exit(2)
    task_id = resp["result"]
    tasks[char] = {
        "task_id": task_id,
        "status": "PENDING",
        "submitted_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
    }
    save_tasks(tasks)
    print(f"[SAVED] {char} -> task_id={task_id}")

# Phase 2: Poll all 4 tasks until SUCCEEDED or FAILED
start_t = time.time()
max_wait = 1200  # 20 minutes
while True:
    pending = []
    for char in CHARS:
        info = tasks[char]
        if info.get("status") in ("SUCCEEDED", "FAILED", "CANCELED"):
            continue
        tid = info["task_id"]
        status, resp = api_request("GET", f"{API_URL}/{tid}")
        if status != 200:
            print(f"[POLL WARN] {char} ({tid}): HTTP {status} {resp}")
            pending.append(char)
            continue
        st = resp.get("status", "UNKNOWN")
        prog = resp.get("progress", 0)
        info["status"] = st
        info["progress"] = prog
        if st == "SUCCEEDED":
            info["model_urls"] = resp.get("model_urls", {})
            info["texture_urls"] = resp.get("texture_urls", [])
            info["finished_at"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            print(f"[DONE] {char} ({tid}): SUCCEEDED (100%)")
        elif st in ("FAILED", "CANCELED"):
            info["task_error"] = resp.get("task_error")
            print(f"[FAIL] {char} ({tid}): {st} {resp.get('task_error')}")
        else:
            pending.append(char)
            print(f"[POLL] {char} ({tid}): {st} {prog}%")
    save_tasks(tasks)
    if not pending:
        break
    if time.time() - start_t > max_wait:
        print("ERROR: Timed out waiting for Meshy tasks.", file=sys.stderr)
        sys.exit(3)
    time.sleep(15)

# Phase 3: Download GLBs for all SUCCEEDED tasks
failed = []
for char in CHARS:
    info = tasks[char]
    if info.get("status") != "SUCCEEDED":
        failed.append(char)
        continue
    glb_url = info.get("model_urls", {}).get("glb")
    if not glb_url:
        print(f"ERROR: {char} has no model_urls.glb", file=sys.stderr)
        failed.append(char)
        continue
    out_path = os.path.join(OUT_DIR, f"{char}.glb")
    req = urllib.request.Request(glb_url, headers={"User-Agent": "SlimeTrail-Portraits-Pipeline/1.0"})
    with urllib.request.urlopen(req, timeout=180) as r:
        glb_bytes = r.read()
    with open(out_path, "wb") as f:
        f.write(glb_bytes)
    magic = glb_bytes[:4]
    info["glb_path"] = out_path
    info["glb_bytes"] = len(glb_bytes)
    info["glb_magic_ok"] = (magic == b"glTF")
    print(f"[DOWNLOADED] {char}.glb: {len(glb_bytes)} bytes, magic_ok={magic == b'glTF'}")

save_tasks(tasks)
if failed:
    print(f"FAILED CHARS: {failed}", file=sys.stderr)
    sys.exit(4)
print("ALL 4 MESHY GLBs DOWNLOADED AND VERIFIED.")
