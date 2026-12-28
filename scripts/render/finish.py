"""
From the renders to the site: python scripts/render/finish.py <folder with renders> [shop|sketch]
The new photos keep only the shadow under the cheese, faded out before the picture ends.
The old website's photos get what a cheap camera's automatic setting does to them.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance

src, out = Path(sys.argv[1]), Path(__file__).resolve().parents[2] / 'src/assets' / (sys.argv[2] if len(sys.argv) > 2 else 'shop')
smooth = lambda t: (lambda c: c * c * (3 - 2 * c))(np.clip(t, 0, 1))
for f in sorted(src.glob('*.png')):
    m = Image.open(f)
    if f.stem.endswith('-flash'):
        ImageEnhance.Contrast(ImageEnhance.Brightness(m.convert('RGB')).enhance(1.75)).enhance(1.12).save(out / f.name, optimize=True); continue
    a = np.asarray(m.convert('RGBA')).astype(float); h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w]; edge = np.minimum(np.minimum(x, w - 1 - x) / (w * .12), np.minimum(y, h - 1 - y) / (h * .14))
    shadow = a[..., 3] < 250
    soft = np.maximum(0, a[..., 3] - 10) * 245 / 255 * smooth(edge)
    a[..., :3] = 255 * np.minimum(1, a[..., :3] / 255 * 1.1) ** .94  # a touch lighter, as printed food is
    a[..., 3] = np.where(shadow, np.where(a[..., :3].max(-1) > 40, a[..., 3], soft), a[..., 3])
    Image.fromarray(a.round().astype(np.uint8), 'RGBA').save(out / f.name, optimize=True)
    print(f.name, 'floor left at the border:', int(a[0, :, 3].max()), int(a[-1, :, 3].max()), int(a[:, -1, 3].max()))
