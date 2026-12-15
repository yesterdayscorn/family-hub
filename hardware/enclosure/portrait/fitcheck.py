import sys,io,contextlib
src=open('portrait.py').read()
with contextlib.redirect_stdout(io.StringIO()): exec(src)
# ---------- proxies (assembled coordinates: x right, y down, z depth from front face) ----------
def B(x0,y0,z0,x1,y1,z1): return box(min(x0,x1),min(y0,y1),min(z0,z1),max(x0,x1),max(y0,y1),max(z0,z1))
SX0=(W-SCR_W)/2; screen=B(SX0,PY+CLR/2,LIP,SX0+SCR_W,PY+CLR/2+SCR_H,LIP+SCR_T)
pcb_b=DB-COVER_T-2.0; pcb_t=pcb_b-1.6      # Pi PCB back face sits on 2 mm standoffs
px0,py0=PI_X0,PI_Y0; px1,py1=PI_X0+56,PI_Y0+85
pi={}
pi['pcb']=B(px0,py0,pcb_t,px1,py1,pcb_b)
pi['gpio']=B(px0+1,py0+7,pcb_t-8.5,px0+6,py0+58,pcb_t)              # 2x20 header along the left long edge
pi['eth']=B(px1-2-16,py1-19.5,pcb_t-13.5,px1-2,py1+2,pcb_t)          # Ethernet near the HDMI side
pi['usb1']=B(px0+22.5,py1-15.5,pcb_t-15.6,px0+35.5,py1+2,pcb_t)
pi['usb2']=B(px0+4.5,py1-15.5,pcb_t-15.6,px0+17.5,py1+2,pcb_t)
pi['hdmi']=B(px1-11.5+1,py0+32-7.5,pcb_t-6.5,px1+1,py0+32+7.5,pcb_t)
pi['pwr']=B(px1-5+1.5,py0+10.6-4,pcb_t-3,px1+1.5,py0+10.6+4,pcb_t)
pi['sd']=B(px0+18,py0-2.5,pcb_b,px0+33,py0+12,pcb_b+1.4)
# cable/plug keep-out zones
zones={}
zones['hdmi plug']=B(px1+1,py0+32-11,pcb_t-3.25-6,px1+30,py0+32+11,pcb_t-3.25+6)
zones['power plug (90deg)']=B(px1+1.5,py0+10.6-6,pcb_t-1.5-5,px1+20,py0+10.6+6,pcb_t-1.5+5)
zones['usb plugs (90deg)']=B(px0+3,py1+2,pcb_t-15.6,px0+37,py1+2+16,pcb_t)
zones['scanner module']=cyl(SCAN[0],SCAN[1],4.0,20.0,30.0)

assembly={'frame_upper':upper,'frame_chin':chin,'cover_main':cov_main,'cover_chin':cov_chin}
def vol(m): return m.volume() if hasattr(m,'volume') else 0
res=[]
things={'screen':screen,**{'pi '+k:v for k,v in pi.items()},**zones}
for a,ma in things.items():
    for b,mb in assembly.items():
        v=(ma^mb).volume()
        if v>0.5: res.append((a,b,round(v,1)))
names=list(things)
for i in range(len(names)):
    for j in range(i+1,len(names)):
        a,b=names[i],names[j]
        if a.startswith('pi ') and b.startswith('pi '): continue
        if (a,b) in [('pi usb1','usb plugs (90deg)'),('pi usb2','usb plugs (90deg)'),('pi hdmi','hdmi plug'),('pi pwr','power plug (90deg)')]: continue
        v=(things[a]^things[b]).volume()
        if v>0.5: res.append((a,b,round(v,1)))
# part vs part
pn=list(assembly)
for i in range(len(pn)):
    for j in range(i+1,len(pn)):
        v=(assembly[pn[i]]^assembly[pn[j]]).volume()
        if v>0.5: res.append((pn[i],pn[j],round(v,1)))
for r in res: print('CLASH',*r)
print('gap GPIO header top to screen back mm', round((pcb_t-8.5)-(LIP+SCR_T),2))
print('usb stack lowest z',pcb_t-15.6,'screen back',LIP+SCR_T,'screen bottom y',PY+CLR/2+SCR_H,'usb stack top y',py1-19.5)
print('space below usb ends to chin inner wall', round(H-WALL-(py1+2),1))

# near-misses: grow each proxy by 1 mm and recheck against printed parts
def grow(m,d=1.0):
    mm=m.to_mesh();import numpy as np
    v=np.array(mm.vert_properties)[:,:3];lo=v.min(0)-d;hi=v.max(0)+d
    return box(*lo,*hi)
for a,ma in things.items():
    if a=='scanner module' : continue
    for b,mb in assembly.items():
        v=(grow(ma)^mb).volume()
        if v>0.5: print('TIGHT (<1 mm)',a,b,round(v,1))
