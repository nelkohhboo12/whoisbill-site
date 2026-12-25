#!/usr/bin/env python3
"""把一个作品文件夹里的图片压成 WebP 大图（最宽1600）+ -800 小图。
用法: python3 tools/optimize.py assets/works/07-xxx [--keep]
"""
import os, sys
from PIL import Image

folder = sys.argv[1]
keep = '--keep' in sys.argv
for name in sorted(os.listdir(folder)):
    if not name.lower().endswith(('.jpg', '.jpeg', '.png')):
        continue
    path = os.path.join(folder, name)
    stem = os.path.splitext(name)[0]
    im = Image.open(path).convert('RGB')
    if im.width > 1600:
        im = im.resize((1600, int(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(os.path.join(folder, stem + '.webp'), 'WEBP', quality=82, method=6)
    if im.width > 800:
        im.resize((800, int(im.height * 800 / im.width)), Image.LANCZOS).save(
            os.path.join(folder, stem + '-800.webp'), 'WEBP', quality=80, method=6)
    print(name, '->', stem + '.webp', os.path.getsize(os.path.join(folder, stem + '.webp')) // 1024, 'KB')
    if not keep:
        os.remove(path)
