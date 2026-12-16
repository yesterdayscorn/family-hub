# Fridge Hub PORTRAIT v0.7 (Jerry's measurements Dec 15: Pi sits centred on the screen's own 5 mm standoffs, x 58-111, y 108-194; tallest part 22.5 mm above the screen back -> case 12 mm deeper (DB 42); cable lane x 55-132 at the joint: no bulkhead or tab there, tabs at x 20 and 153; Pi posts removed from the cover). v0.6: (no FRIDGE HUB wordmark; chin prints face down like the upper frame). v0.5: (lap joint: chin side walls carry hidden lips that slide into pockets inside the upper frame's side walls). v0.4: (fit-checked with screen + Pi 3 B+ models: Pi moved 5 mm down to clear the screen, flat 3.5 mm covers with magnet pockets, left alignment tongue, screw head recesses). Units mm. x right (front view), y down, z depth (0 front).
import numpy as np, trimesh, os, json
from manifold3d import Manifold as M, CrossSection as CS, JoinType
SEG=64
W,H=168.0,296.0; DB=42.0; R=8.0; LIP=2.5
SCR_W,SCR_H,SCR_T=157.4,239.4,12.3; CLR=0.6
PW,PH=SCR_W+CLR,SCR_H+CLR; PX=(W-PW)/2; PY=5.0; WALL=PX
WIN_W,WIN_H=146.0,228.0
SPLIT=250.0; COVER_T=2.0; REB=1.2
SCAN=(84.0,268.0); SCAN_HOLE=25.4
PI_X0,PI_Y0=58.0,108.0   # measured: Pi on the screen's standoffs (USB end 51.6 mm above the screen's bottom edge)
LANE=(55.0,132.0)        # cable lane across the joint, kept clear
PI_HOLES=[(PI_X0+3.5,PI_Y0+3.5),(PI_X0+52.5,PI_Y0+3.5),(PI_X0+3.5,PI_Y0+61.5),(PI_X0+52.5,PI_Y0+61.5)]
UP_BOSS=[(140.0,245.5)]
CHIN_BOSS=[(30.0,285.0),(150.0,285.0)]
TONGUES=[(20.0,245.5),(153.0,245.5)]
MAG_MAIN=[(24,24),(144,24),(24,110),(144,110),(100,200),(144,200)]
MAG_CHIN=[(84,276)]
def box(x0,y0,z0,x1,y1,z1): return M.cube([x1-x0,y1-y0,z1-z0]).translate([x0,y0,z0])
def rrect(x0,y0,w,h,r,z0,z1):
    return CS.square([w-2*r,h-2*r]).offset(r,JoinType.Round,2.0,SEG).translate([x0+r,y0+r]).extrude(z1-z0).translate([0,0,z0])
def cyl(x,y,z0,z1,d): return M.cylinder(z1-z0,d/2,d/2,SEG).translate([x,y,z0])
zs=LIP+SCR_T
body=rrect(0,0,W,H,R,0,DB)
body-=box(WALL,WALL,LIP,W-WALL,H-WALL,DB+1)
wx=PX+(PW-WIN_W)/2; wy=PY+(PH-WIN_H)/2
body-=rrect(wx,wy,WIN_W,WIN_H,3,-1,LIP+1)
body-=box(WALL-REB,WALL-REB,DB-COVER_T,W-WALL+REB,H-WALL+REB,DB+1)
body+=box(30,WALL,DB-COVER_T-2.2,138,WALL+3.0,DB-COVER_T-1.0)          # top hook ledge
zb=zs+0.3
for y in (PY+40,PY+PH/2,PY+PH-40):
    body+=box(WALL-0.01,y-5,zb,WALL+0.8,y+5,zb+1.2); body+=box(W-WALL-0.8,y-5,zb,W-WALL+0.01,y+5,zb+1.2)
for x in (50,118): body+=box(x-5,WALL-0.01,zb,x+5,WALL+0.8,zb+1.2)
body+=box(WALL,PY+PH,LIP,LANE[0],PY+PH+2,zs)                              # chin shelf, gap for the cable lane
body+=box(LANE[1],PY+PH,LIP,W-WALL,PY+PH+2,zs)
body+=cyl(SCAN[0],SCAN[1],LIP-0.01,4.0,34); body-=cyl(SCAN[0],SCAN[1],-1,6,SCAN_HOLE)
for (x,y) in UP_BOSS:  body+=cyl(x,y,zs+4.6,DB-COVER_T,8.2); body-=cyl(x,y,DB-COVER_T-6.5,DB+1,4.0)
for (x,y) in CHIN_BOSS: body+=cyl(x,y,LIP-0.01,DB-COVER_T,9); body-=cyl(x,y,DB-COVER_T-6.5,DB+1,4.0)
for i in range(8):  x=30+i*13; body-=box(x,-1,zs+2,x+7,WALL+1,DB-COVER_T-3.5)            # top vents
for i in range(6):  x=12+i*9;  body-=box(x,H-WALL-1,LIP+3,x+5,H+1,DB-COVER_T-2)            # chin vents under the Pi
body-=box(W-WALL-1,26,LIP+2,W+1,40,zs-1)                                                   # brightness button notch (right wall)
body-=rrect(W-WALL-1,150,WALL+2,14,3,DB-COVER_T-7,DB+1)                                    # cord exit

# split into two prints
upper=body ^ box(-1,-1,-1,W+1,SPLIT,DB+1)
chin =(body ^ box(-1,SPLIT,-1,W+1,H+1,DB+1))
# upper bulkhead behind the screen's bottom edge (x 68..right wall; the Pi and the screen sockets use the gap on the left).
# lower part fills under the screen edge; upper part (behind the screen) is 9 mm deep with a 45 deg chamfer underneath, so it prints face down without supports.
ZT=DB-COVER_T-6   # 22: top of bulkhead, tabs rest on it
SEGS=[(WALL-0.01,LANE[0]),(LANE[1],W-WALL+0.01)]   # bulkhead on both sides of the cable lane
BX1=W-WALL+0.01
for (a,b) in SEGS:
    upper+=box(a,PY+PH,LIP-0.01,b,SPLIT,ZT)
    for i in range(9):   # stepped 45-degree chamfer from y 245.2 back to 241 between z 14.8 and 19.4
        yy=PY+PH-(i+1)*(PY+PH-241.0)/9; upper+=box(a,yy,zs+0.6+0.5*i,b,SPLIT,ZT)
for (x,y) in TONGUES: upper-=cyl(x,y,ZT-6.5,DB,4.0)                 # heat-set inserts for the chin tabs
# chin bulkhead (mates to the upper one) + tabs that reach over the split and rest on the upper bulkhead
for (a,b) in SEGS: chin+=box(a,SPLIT,LIP-0.01,b,SPLIT+2.5,DB-COVER_T)
# LAP JOINT (v0.5): both side walls of the chin carry a hidden 2.4 mm lip that slides 5.7 mm up into a pocket inside
# the upper frame's side walls. The outer 2.4 mm skin and the front/back faces stay whole, so the seam is a clean line.
LIP_IN,LIP_OUT=2.6,WALL          # lip spans x 2.6..5.0 (left) and mirrored on the right
LAPY=244.3; LZ0,LZ1=LIP+0.5,DB-COVER_T-0.2
for (a,b) in ((LIP_IN,LIP_OUT),(W-LIP_OUT,W-LIP_IN)):
    upper-=box(a-0.2,LAPY-0.2,LZ0-0.2,b+0.01,SPLIT+1,LZ1+0.2)      # pocket, 0.2 mm clearance
    chin+=box(a,LAPY,LZ0,b+(0.01 if a<84 else 0),SPLIT+0.5,LZ1)       # lip
for (x,y) in TONGUES:
    chin+=box(max(x-10,WALL-0.01),241.0,ZT+0.2,min(x+10,BX1),SPLIT+2.5,DB-COVER_T); chin-=cyl(x,y,ZT,DB+1,3.4)
# covers
cx0,cy0=WALL-REB+0.2,WALL-REB+0.2; cx1,cy1=W-WALL+REB-0.2,H-WALL+REB-0.2
CT=3.5   # cover thickness: flat outside (prints outside-face down, no overhangs); sits 2 mm in the rebate, 1.5 mm proud
def cover(y0,y1,hook,bosses,mags,pi):
    c=box(cx0,y0,DB-COVER_T,cx1,y1,DB-COVER_T+CT)
    zo=DB-COVER_T+CT   # outside face (against the fridge)
    if hook:
        c+=box(34,WALL+3.4,DB-COVER_T-3.4,134,WALL+4.9,DB-COVER_T+0.01); c+=box(34,WALL+0.4,DB-COVER_T-3.4,134,WALL+4.9,DB-COVER_T-2.5)
    for (x,y) in bosses: c-=cyl(x,y,DB-COVER_T-1,zo+1,3.4); c-=cyl(x,y,zo-2.0,zo+1,6.4)      # M3 clearance + head recess
    for (x,y) in mags: c-=cyl(x,y,zo-3.2,zo+1,20.4)                                               # 20 x 3 magnet pocket, glue in flush
    if pi:   # vent slots over the Pi (the Pi is mounted on the screen now, no posts)
        for i in range(6): y=PI_Y0+12+i*11; c-=box(PI_X0+8,y,DB-COVER_T-1,PI_X0+46,y+4,zo+1)
    return c
cov_main=cover(cy0,SPLIT-0.2,True,UP_BOSS+TONGUES,MAG_MAIN,True)
cov_chin=cover(SPLIT+0.2,cy1,False,CHIN_BOSS,MAG_CHIN,False)
blank=(cyl(0,0,0,LIP,25.2)+cyl(0,0,LIP,LIP+1.4,30))-cyl(0,0,LIP+0.6,LIP+2,18)
blank=blank.translate([SCAN[0],SCAN[1],0])
parts={'frame_upper':upper,'frame_chin':chin,'cover_main':cov_main,'cover_chin':cov_chin,'scanner_blank':blank}
def tm(m):
    me=m.to_mesh(); return trimesh.Trimesh(vertices=np.array(me.vert_properties)[:,:3],faces=np.array(me.tri_verts),process=True)
out='/home/user/cadp/out'; vout='/home/user/viewerp/models'; os.makedirs(out,exist_ok=True); os.makedirs(vout,exist_ok=True)
for f in os.listdir(out): os.remove(os.path.join(out,f))
for n,m in parts.items():
    a=tm(m); a.merge_vertices()
    json.dump({'v':np.round(a.vertices,2).ravel().tolist(),'f':a.faces.ravel().tolist()},open(f'{vout}/{n}.json','w'),separators=(',',':'))
FLIP=trimesh.transformations.rotation_matrix(np.pi,[1,0,0])
# print orientation: frame upper AND chin face down (front face on the plate); covers outside face down
pr={'frame_upper':(upper,False),'frame_chin_facedown':(chin,False),
    'cover_main':(cov_main,True),'cover_chin':(cov_chin,True),'scanner_blank':(blank,False)}
sc=trimesh.Scene(); xo=0
for n,(m,flip) in pr.items():
    t=tm(m)
    if flip: t.apply_transform(FLIP)
    t.apply_translation(-t.bounds[0])
    t.export(f'{out}/FridgeHubPortrait_{n}.stl')
    comps=len(t.split(only_watertight=False))
    print(n,'watertight',t.is_watertight,'pieces',comps,round(t.volume/1000,1),np.round(t.extents,1))
    tt=t.copy(); tt.apply_translation([xo,0,0]); xo+=t.extents[0]+15; sc.add_geometry(tt,node_name=n,geom_name=n)
open(f'{out}/FridgeHubPortrait_v0.7_all_parts.3mf','wb').write(trimesh.exchange.threemf.export_3MF(sc))
asm=tm(upper+chin+cov_main+cov_chin+blank); asm.export(f'{out}/FridgeHubPortrait_v0.7_ASSEMBLED_preview_do_not_print.stl')
print('assembled',np.round(asm.extents,1))
