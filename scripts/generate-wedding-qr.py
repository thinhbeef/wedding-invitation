"""Regenerate the local QR assets: python scripts/generate-wedding-qr.py.

Requires qrcode, Pillow, numpy and opencv-python. The payload in weddingGift.json
was decoded from the supplied QR image; it has no fixed amount or transfer note.
"""

import binascii
import json
from pathlib import Path

import cv2
import numpy as np
import qrcode


ROOT = Path(__file__).resolve().parents[1]
gift = json.loads((ROOT / 'src/data/weddingGift.json').read_text(encoding='utf-8'))
payload = gift['qrPayload']
checksum = f'{binascii.crc_hqx(payload[:-4].encode(), 0xFFFF):04X}'
assert payload[-4:] == checksum, 'Invalid source QR checksum'
assert gift['accountNumber'] in payload and gift['bankBin'] in payload

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=16, border=4)
qr.add_data(payload, optimize=0)
qr.make(fit=True)
matrix = qr.get_matrix()
size = len(matrix)
commands = []
for y, row in enumerate(matrix):
    for x, filled in enumerate(row):
        if filled:
            commands.append(f'M{x} {y}h1v1h-1z')

directory = ROOT / 'public/images'
directory.mkdir(parents=True, exist_ok=True)
svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" width="{size * 16}" height="{size * 16}" '
    f'viewBox="0 0 {size} {size}" shape-rendering="crispEdges">'
    f'<path fill="#fff" d="M0 0h{size}v{size}H0z"/>'
    f'<path fill="#343b30" d="{"".join(commands)}"/></svg>\n'
)
(directory / 'wedding-gift-qr.svg').write_text(svg, encoding='utf-8')
png = qr.make_image(fill_color='#343b30', back_color='white').convert('RGB')
png.save(directory / 'wedding-gift-qr.png', optimize=True)
decoded, _, _ = cv2.QRCodeDetector().detectAndDecode(np.array(png))
assert decoded == payload, 'Generated QR does not match the supplied payload'
print(f'Created SVG and PNG ({png.width}px); decoded payload matches the original QR.')
