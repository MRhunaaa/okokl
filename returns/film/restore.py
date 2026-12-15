"""Joins the film parts into Return-Dad.mp4 (the exact file uploaded to YouTube) and checks it.   python restore.py"""
import hashlib
from pathlib import Path
here = Path(__file__).resolve().parent
data = b"".join(p.read_bytes() for p in sorted(here.glob("Return-Dad.mp4.part*")))
assert hashlib.sha256(data).hexdigest() == "7e4ca0693da73c91ace708d2011ffbf9162b156b6ee829ee457c7fe7b2210a23", "a part is missing or damaged"
(here / "Return-Dad.mp4").write_bytes(data); print("Return-Dad.mp4", len(data), "bytes, hash OK")
