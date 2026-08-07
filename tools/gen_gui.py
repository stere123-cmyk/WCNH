from PIL import Image, ImageDraw, ImageFont
import os

OUT = r'E:\mcnh\kubejs\assets\poopsky\textures\gui'
os.makedirs(OUT, exist_ok=True)
FONT = r'C:\Windows\Fonts\msyhbd.ttc'
TITLE_FONT = ImageFont.truetype(FONT, 10)

def RGBA(c, a=255):
    return (*c, a)

def vgrad(img, draw, box, top, bottom):
    x0, y0, x1, y1 = box
    for y in range(y0, y1):
        t = (y - y0) / max(1, (y1 - y0 - 1))
        c = tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        draw.line([(x0, y), (x1, y)], fill=c)

def frame_bg(title, zones, path):
    W, H = 200, 192
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W - 1, H - 1], fill=(16, 20, 24, 255))
    vgrad(img, d, (1, 1, W - 2, H - 2), (35, 40, 47), (24, 28, 34))
    # title bar
    vgrad(img, d, (1, 2, W - 2, 19), (41, 47, 56), (29, 34, 41))
    d.rectangle([1, 19, W - 2, 20], fill=RGBA((0, 204, 204), 200))
    d.rectangle([1, 20, W - 2, 21], fill=(18, 22, 27, 255))
    # machine panel
    d.rounded_rectangle([4, 22, W - 5, 98], radius=3, outline=(47, 54, 64, 255), fill=(29, 34, 41, 255))
    d.rounded_rectangle([5, 23, W - 6, 97], radius=2, outline=(23, 27, 33, 255))
    vgrad(img, d, (6, 24, W - 7, 28), (46, 54, 64), (33, 39, 47))
    # zones
    for (zx, zy, zw, zh) in zones:
        d.rounded_rectangle([zx, zy, zw, zh], radius=2, outline=(43, 50, 60, 255), fill=(23, 28, 35, 190))
        d.rectangle([zx + 1, zy + 1, zx + 2, zh - 1], fill=RGBA((0, 204, 204), 70))
    # player inventory area
    d.rectangle([0, 100, W - 1, H - 1], fill=(19, 23, 27, 255))
    d.rectangle([1, 99, W - 2, 100], fill=(42, 49, 58, 255))
    d.rectangle([1, 98, W - 2, 99], fill=RGBA((0, 204, 204), 60))
    img.save(path)

def gen_slot():
    img = Image.new('RGBA', (20, 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, 19, 19], radius=3, outline=(76, 84, 94, 255), fill=(17, 21, 26, 255))
    d.rounded_rectangle([1, 1, 18, 18], radius=2, outline=(10, 12, 15, 255), fill=(20, 25, 31, 255))
    vgrad(img, d, (2, 2, 17, 9), (37, 44, 52), (26, 31, 38))
    d.line([(4, 4), (15, 4)], fill=RGBA((255, 255, 255), 28))
    d.line([(4, 4), (4, 15)], fill=RGBA((255, 255, 255), 22))
    d.line([(5, 17), (16, 17)], fill=(6, 8, 10, 255))
    d.line([(17, 5), (17, 17)], fill=(6, 8, 10, 255))
    d.rectangle([4, 17, 15, 18], fill=RGBA((0, 204, 204), 46))
    img.save(os.path.join(OUT, 'machine_slot.png'))

def gen_progress():
    W, H = 32, 22
    def arrow(d, box, fill):
        x0, y0, x1, y1 = box
        head = 8
        d.polygon([(x0, y0), (x1 - head, y0), (x1 - head, y0 + 3), (x1, y0 + (y1 - y0) // 2),
                   (x1 - head, y1 - 3), (x1 - head, y1), (x0, y1)], fill=fill)
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, W - 1, H - 1], radius=3, outline=(58, 66, 76, 255), fill=(18, 22, 27, 255))
    arrow(d, (5, 4, 27, 18), (58, 66, 76, 255))
    img.save(os.path.join(OUT, 'progress_empty.png'))
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, W - 1, H - 1], radius=3, outline=(0, 60, 60, 255), fill=(13, 17, 22, 255))
    d.polygon([(5, 4), (18, 4), (18, 7), (27, 11), (18, 15), (18, 18), (5, 18)], fill=(0, 200, 176, 255))
    d.polygon([(6, 6), (16, 6), (16, 8), (24, 11), (16, 14), (16, 16), (6, 16)], fill=(120, 255, 235, 200))
    img.save(os.path.join(OUT, 'progress_filled.png'))

def gen_tank():
    img = Image.new('RGBA', (22, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, 21, 63], outline=(82, 91, 102, 255))
    d.rectangle([0, 0, 21, 4], fill=(47, 54, 63, 255))
    d.rectangle([0, 59, 21, 63], fill=(47, 54, 63, 255))
    d.rectangle([0, 0, 1, 63], fill=(62, 70, 80, 255))
    d.rectangle([20, 0, 21, 63], fill=(62, 70, 80, 255))
    d.rectangle([2, 5, 19, 58], fill=(10, 40, 44, 160))
    for y in range(5, 59):
        t = (y - 5) / 54.0
        a = int(120 + 70 * t)
        d.line([(2, y), (19, y)], fill=(14, 46, 52, a))
    d.line([(3, 6), (3, 57)], fill=(160, 240, 240, 70))
    for y in range(10, 59, 9):
        d.line([(6, y), (8, y)], fill=(90, 200, 200, 130))
        d.line([(13, y), (15, y)], fill=(90, 200, 200, 130))
    img.save(os.path.join(OUT, 'tank.png'))

def gen_dots():
    for name, rgb in (('struct_off.png', (220, 60, 60)), ('struct_on.png', (80, 200, 90))):
        img = Image.new('RGBA', (10, 10), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        d.ellipse((0, 0, 9, 9), fill=RGBA(rgb))
        d.ellipse((2, 2, 7, 7), fill=RGBA(tuple(min(255, c + 60) for c in rgb)))
        img.save(os.path.join(OUT, name))

gen_slot()
gen_progress()
gen_tank()
gen_dots()

z_liq = (6, 26, 56, 96)
z_inp = (64, 26, 148, 96)
z_out = (152, 26, 194, 96)
z_str = (174, 34, 196, 52)

frame_bg('高压机', [], os.path.join(OUT, 'press_bg.png'))
frame_bg('炼粪锅', [z_liq, z_inp, z_out], os.path.join(OUT, 'cauldron_bg.png'))
frame_bg('模式卡刻印机', [z_liq, z_inp, z_out], os.path.join(OUT, 'imprinter_bg.png'))
frame_bg('粪化加工中心', [z_liq, z_inp, z_out, z_str], os.path.join(OUT, 'reactor_bg.png'))
frame_bg('自动筛机', [(64, 26, 142, 98), (146, 26, 196, 98)], os.path.join(OUT, 'auto_sieve_bg.png'))

# ---- auto_sieve block texture (16x16 machine) ----
BLOCK = r'E:\mcnh\kubejs\assets\poopsky\textures\block'
os.makedirs(BLOCK, exist_ok=True)
img = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, 15, 15], fill=(34, 38, 44, 255))
vgrad(img, d, (1, 1, 14, 14), (46, 52, 60), (26, 30, 36))
d.rectangle([1, 1, 14, 2], fill=(70, 78, 88, 255))
d.rectangle([1, 14, 14, 14], fill=(18, 21, 25, 255))
d.rectangle([3, 3, 12, 10], outline=(0, 204, 204, 255), fill=(18, 30, 34, 255))
d.rectangle([4, 4, 11, 9], outline=(0, 140, 140, 255), fill=(10, 22, 26, 255))
for gx in range(4, 11, 2):
    d.line([(gx, 4), (gx, 9)], fill=(0, 204, 204, 160))
    d.line([(4, gx), (9, gx)], fill=(0, 204, 204, 160))
d.rectangle([3, 11, 12, 12], fill=(40, 48, 56, 255))
d.line([(3, 13), (12, 13)], fill=(0, 204, 204, 200))
img.save(os.path.join(BLOCK, 'auto_sieve.png'))

print('auto_sieve textures generated')
