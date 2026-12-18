#!/usr/bin/env python3
"""Render the 4 screenshots (1024x640) in the game's own layout:
scene-first parade yard, solid cones, red stolen tunic, named guard
pills, NEXT MOVE rail, footer spec strip. States: saluted in cone /
VOSS inspecting + cooling / forged+tailored walk-past / strongbox."""
import math, os
from PIL import Image, ImageDraw, ImageFont

B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def f(sz, bold=True): return ImageFont.truetype(B if bold else R, sz)
CRATES = [(196,214,104,60),(412,336,124,60),(584,196,96,92),(306,456,132,54),(652,436,96,60),(120,356,88,54)]
CONE = {"PATROL":(242,227,172),"WARY":(245,192,78),"SEARCHING":(240,140,46),"SEEN!":(226,59,59)}

def cone(img, x, y, facing, state):
    ov = Image.new("RGBA", img.size, (0,0,0,0)); d = ImageDraw.Draw(ov)
    d.pieslice([x-214,y-214,x+214,y+214], math.degrees(facing)-26, math.degrees(facing)+26,
               fill=CONE[state]+(140,))
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rectangle([24,84,796,536], fill=255)
    img.paste(Image.alpha_composite(img, ov), (0,0), mask)

def guard(img, x, y, facing, name, state, pct, boss=False, salute=False):
    cone(img, x, y, facing, state)
    d = ImageDraw.Draw(img)
    r = 17 if boss else 14
    d.ellipse([x-r,y-r,x+r,y+r], fill=(226,59,59) if boss else (216,222,232), outline=(16,24,32), width=3)
    d.text((x,y), "V" if boss else name[0], font=f(14), fill=(16,24,32), anchor="mm")
    label = f"{name} {'SALUTES' if salute else state} {pct}%"
    w = d.textlength(label, font=f(15)) + 18
    d.rounded_rectangle([x-w/2,y-48,x+w/2,y-24], 6, fill=(16,24,32))
    d.text((x,y-36), label, font=f(15), fill=(255,255,255), anchor="mm")

def shot(path, banner, banner_col, guards, player, rail_note, cool, log, disguised=True):
    img = Image.new("RGBA", (1024,640), (16,24,32,255)); d = ImageDraw.Draw(img)
    d.text((24,12), "THE STOLEN UNIFORM — guards salute you, VOSS inspects your face",
           font=f(23), fill=(255,255,255))
    d.text((24,46), banner, font=f(21), fill=banner_col)
    d.rectangle([24,84,796,536], fill=(29,47,66), outline=(51,80,110), width=3)
    for gx in range(24,797,92): d.line([gx,84,gx,536], fill=(36,58,80), width=1)
    for gy in range(84,537,92): d.line([24,gy,796,gy], fill=(36,58,80), width=1)
    d.rectangle([96,104,228,188], fill=(90,70,50), outline=(60,45,30), width=3)
    d.text((110,118), "TAILOR HUT", font=f(17), fill=(255,233,168))
    d.text((106,144), "stolen tunic", font=f(13), fill=(255,233,168))
    d.text((106,164), "papers · fit · buttons", font=f(13), fill=(255,255,255))
    for (cx,cy,w,h) in CRATES:
        d.rectangle([cx,cy,cx+w,cy+h], fill=(138,106,66), outline=(110,84,51), width=3)
        d.line([cx,cy,cx+w,cy+h], fill=(110,84,51), width=2)
    d.rectangle([724,118,780,202], fill=(55,214,122))
    d.text((752,160), "EXIT", font=f(18), fill=(6,40,26), anchor="mm")
    for g in guards: guard(img, *g)
    d = ImageDraw.Draw(img)
    px,py = player
    d.ellipse([px-21,py-21,px+21,py+21], outline=(55,214,122), width=4)
    d.ellipse([px-15,py-15,px+15,py+15], fill=(194,47,47) if disguised else (255,233,168),
              outline=(16,24,32), width=3)
    d.text((px,py), "YOU", font=f(11), fill=(255,255,255) if disguised else (16,24,32), anchor="mm")
    d.text((816,92), "NEXT MOVE", font=f(19), fill=(255,255,255))
    moves = ["1 BANK $240","seen 0% · safe","2 FORGED PAPERS -$30","inspection halved 20s",
             "3 TAILOR FIT -$45","VOSS rate halved","4 STRONGBOX $610","caught = lose all"]
    for i,m in enumerate(moves):
        d.text((816,124+i*27), m, font=f(15 if i%2==0 else 13),
               fill=(255,233,168) if i%2==0 else (200,210,225))
    d.text((816,356), rail_note, font=f(15), fill=(55,214,122))
    d.text((816,392), "cools behind cover:", font=f(14), fill=(200,210,225))
    d.text((816,416), cool, font=f(17), fill=(255,255,255))
    d.text((816,452), log, font=f(13), fill=(160,175,195))
    d.text((24,552), "Ground 137/512 · 1,536 guards · 1,536 medals · cash $240 · WASD + F uniform",
           font=f(18), fill=(255,255,255))
    d.text((24,584), "Rule: disguised = saluted far, inspected near · VOSS inspects at any range",
           font=f(17), fill=(245,192,78))
    img.convert("RGB").save(path, optimize=True)
    print(path, os.path.getsize(path))

shot("screenshots/shot0.png", "SALUTED — inside MIRA's cone, disguise holds at parade distance", (55,214,122),
     [(330,215,0.9,"MIRA","PATROL",2,False,True),(500,430,2.7,"JUNIPER","PATROL",4),
      (670,215,4.6,"OSKAR","PATROL",6),(646,336,3.4,"CAPTAIN VOSS","PATROL",9,True)],
     (452,300), "stay far, walk bold", "9% cools 14%/s", "MIRA salutes")
shot("screenshots/shot1.png", "VOSS INSPECTING 68% — break his cone, cool behind cover 68% > 12%", (240,140,46),
     [(330,215,0.6,"MIRA","WARY",34),(500,430,3.0,"JUNIPER","PATROL",8),
      (670,215,4.9,"OSKAR","WARY",41),(646,336,2.75,"CAPTAIN VOSS","SEARCHING",68,True)],
     (515,262), "break the cone now", "68% > 12% in 4s", "VOSS knows faces")
shot("screenshots/shot2.png", "FORGED PAPERS + TAILORED FIT — walk straight past VOSS", (55,214,122),
     [(330,215,0.9,"MIRA","PATROL",1,False,True),(500,430,2.2,"JUNIPER","PATROL",2,False,True),
      (670,215,4.6,"OSKAR","PATROL",3,False,True),(646,336,2.4,"CAPTAIN VOSS","WARY",27,True)],
     (600,250), "papers -$30 · tailor -$45", "27% cools 14%/s", "perfect fit")
shot("screenshots/shot3.png", "CARRYING STRONGBOX $610 — bulge doubles inspection, caught = lose all", (240,140,46),
     [(330,215,0.6,"MIRA","WARY",38),(500,430,3.0,"JUNIPER","WARY",29),
      (670,215,4.9,"OSKAR","PATROL",15),(646,336,2.75,"CAPTAIN VOSS","SEARCHING",74,True)],
     (515,262), "strongbox $610 or bank", "74% > 18% in 4s", "bulge seen")
