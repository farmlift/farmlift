#!/usr/bin/env python3
"""
scripts/verify.py — Pre-launch audit for farmlift-site.
Checks: pages load, referenced images exist, no raw mail(), srcset present,
manifest matches image folder. Run from farmlift-site/:
    python scripts/verify.py
"""
import json, os, re, subprocess, sys, time
from urllib.request import urlopen, Request
from urllib.error import URLError, HTTPError

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # farmlift-site/
PORT = 8175
BASE = f"http://127.0.0.1:{PORT}"
PAGES = ["index.html", "apply.html", "verification.html", "offer-response.html"]
FAILURES = []

def fail(msg):
    FAILURES.append(msg)
    print(f"FAIL: {msg}")

def ok(msg):
    print(f"ok:   {msg}")

proc = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)],
                        cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)

def fetch(path):
    try:
        r = urlopen(Request(BASE + path, headers={"User-Agent": "verify/1.0"}), timeout=15)
        return r.status, r.read()
    except HTTPError as e:
        return e.code, b""
    except URLError as e:
        return None, str(e).encode()

# ---------- 1. pages load ----------
print("\n== pages ==")
for p in PAGES:
    code, _ = fetch("/" + p)
    if code == 200:
        ok(f"{p} -> {code}")
    else:
        fail(f"{p} -> {code}")

# ---------- 2. images referenced in HTML exist ----------
print("\n== images ==")
img_dir = os.path.join(ROOT, "images")
img_files = {f for f in os.listdir(img_dir)
             if f != "manifest.json" and os.path.isfile(os.path.join(img_dir, f))}
referenced = set()
for p in PAGES:
    html = open(os.path.join(ROOT, p), encoding="utf-8").read()
    for m in re.finditer(r'<img\b[^>]*\bsrc="([^"]+)"', html, flags=re.IGNORECASE):
        referenced.add(m.group(1))
    for m in re.finditer(r'srcset="([^"]+)"', html):
        for part in m.group(1).split(","):
            part = part.strip()
            if part:
                referenced.add(part.split(" ")[0])

# referenced paths look like "images/X.jpg"; strip the "images/" prefix
referenced_basenames = set()
for r in referenced:
    b = r
    if b.startswith("images/"):
        b = b[len("images/"):]
    elif b.startswith("/images/"):
        b = b[len("/images/"):]
    referenced_basenames.add(b)

missing = [r for r in sorted(referenced_basenames) if not os.path.exists(os.path.join(img_dir, r))]
for r in sorted(referenced_basenames):
    exists = os.path.exists(os.path.join(img_dir, r))
    if exists:
        ok(f"referenced images/{r}")
    else:
        fail(f"referenced but missing: images/{r}")

# orphans: files on disk that are neither referenced directly nor a webp variant of a referenced base image
def base_name(fname):
    m = re.match(r"^(.+)-(\d+)\.webp$", fname)
    return (m.group(1) + ".jpg") if m else fname

orphans = []
for f in sorted(img_files):
    if f in referenced_basenames:
        continue
    if base_name(f) in referenced_basenames:
        continue  # it's a webp variant of a referenced image
    orphans.append(f)
for o in orphans:
    fail(f"orphan image not referenced: {o}")
if not orphans:
    ok("no orphan images")

# ---------- 3. api/send.php ----------
print("\n== backend ==")
code, _ = fetch("/api/send.php")
if code in (200, 400, 405):
    ok(f"api/send.php reachable ({code})")
else:
    fail(f"api/send.php -> {code}")

php = open(os.path.join(ROOT, "api", "send.php"), encoding="utf-8").read()
if re.search(r"\bmail\s*\(", php):
    fail("api/send.php still uses raw mail()")
else:
    ok("api/send.php uses SMTP, not mail()")

# ---------- 4. srcset present ----------
print("\n== responsive images ==")
srcset_count = 0
for p in PAGES:
    html = open(os.path.join(ROOT, p), encoding="utf-8").read()
    srcset_count += len(re.findall(r'srcset=', html))
if srcset_count > 0:
    ok(f"srcset found {srcset_count} times across pages")
else:
    fail("no srcset in HTML")

# ---------- 5. manifest matches images ----------
print("\n== manifest ==")
manifest = json.load(open(os.path.join(img_dir, "manifest.json"), encoding="utf-8"))
manifest_names = {m["filename"] for m in manifest}
manifest_fallbacks = {m["fallback"] for m in manifest if m.get("fallback")}
manifest_variants = set()
for m in manifest:
    for v in m.get("variants", []):
        manifest_variants.add(v)

# expected on disk = manifest filenames + fallbacks + variants
expected = manifest_names | manifest_fallbacks | manifest_variants
actual_base = set()
for f in img_files:
    m = re.match(r"^(.+)-(\d+)\.webp$", f)
    if m:
        actual_base.add(m.group(1) + ".jpg")
    else:
        actual_base.add(f)

# count of base images (<=15)
if len(actual_base) <= 15:
    ok(f"base image count {len(actual_base)} <= 15")
else:
    fail(f"base image count {len(actual_base)} > 15")

missing_from_disk = expected - img_files
extra_on_disk = img_files - expected
if missing_from_disk:
    fail(f"in manifest but missing on disk: {sorted(missing_from_disk)}")
else:
    ok("all manifest files present on disk")
if extra_on_disk:
    fail(f"on disk but not in manifest: {sorted(extra_on_disk)}")
else:
    ok("no extra images on disk")

# every manifest entry has alt + role + usedOn
for m in manifest:
    for key in ("alt", "role", "usedOn"):
        if not m.get(key):
            fail(f"manifest entry {m.get('filename')} missing {key}")

proc.terminate()
proc.wait()

print("\n===============================")
if FAILURES:
    print(f"VERIFY FAILED — {len(FAILURES)} issue(s):")
    for f in FAILURES:
        print("  -", f)
    sys.exit(1)
else:
    print("VERIFY PASSED — all checks green.")
    sys.exit(0)
