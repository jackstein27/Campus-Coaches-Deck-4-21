from pptx import Presentation
from pptx.util import Pt
from pptx.dml.color import RGBColor
import glob, os

SLIDE_W_PX = 1920
SLIDE_H_PX = 1080
# Standard widescreen: 13.33" x 7.5" at 96 dpi
SLIDE_W_EMU = 12192000   # 13.333... inches * 914400
SLIDE_H_EMU = 6858000    # 7.5 inches * 914400

prs = Presentation()
prs.slide_width  = SLIDE_W_EMU
prs.slide_height = SLIDE_H_EMU

blank_layout = prs.slide_layouts[6]  # blank

images = sorted(glob.glob('slide_screenshots/slide_*.png'))
print(f'Building PPTX from {len(images)} images...')

for img_path in images:
    slide = prs.slides.add_slide(blank_layout)
    slide.shapes.add_picture(img_path, 0, 0, SLIDE_W_EMU, SLIDE_H_EMU)
    print(f'  Added {os.path.basename(img_path)}')

out = 'Campus Coaches Deck.pptx'
prs.save(out)
print(f'Saved → {out}')
