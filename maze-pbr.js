/* Secret of the Adventure - WO-SA2-MAZE-GFX procedural 256x256 PBR texture-array synthesizer.
   Zero dependencies, 100% offline. Generates paired Albedo+AO, Tangent-Space Normal, and
   Roughness/Metallic/Emissive maps for all 5 zones (walls, floors, ceilings, doors, trims, timber). */
(function(root){
"use strict";
const S=256;
// Layer layout inside the 22-layer TEXTURE_2D_ARRAY:
// 0..4: Zone 1-5 walls | 5..9: Zone 1-5 floors | 10..14: Zone 1-5 ceilings
// 15..19: Zone 1-5 doors | 20: carved trim/hearth stone | 21: weathered timber
const LAYERS=26; // +22 threshold, 23 wall_cracked, 24 floor_worn, 25 torch_bracket
const OUT=512; // GPU TEXTURE_2D_ARRAY resolution (painted WebP maps are 512x512)
const PBR_DIR="assets-v2/maze-pbr/";

function rng(seed){let s=(seed>>>0)||1;return ()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function mix(a,b,k){return a+(b-a)*k;}
function mix3(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];}

function makeNoise(r,cell){
  const g=Math.max(2,(S/cell)|0),v=new Float32Array(g*g);
  for(let i=0;i<g*g;i++)v[i]=r();
  return (x,y)=>{
    const fx=x/cell,fy=y/cell,x0=Math.floor(fx),y0=Math.floor(fy),tx=fx-x0,ty=fy-y0;
    const sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);
    const ix0=((x0%g)+g)%g,iy0=((y0%g)+g)%g,ix1=(ix0+1)%g,iy1=(iy0+1)%g;
    const a=v[iy0*g+ix0],b=v[iy0*g+ix1],c=v[iy1*g+ix0],d=v[iy1*g+ix1];
    return a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy;
  };
}

function makeBuf(){
  const n=S*S;
  return {
    r:new Float32Array(n),g:new Float32Array(n),b:new Float32Array(n),
    ao:new Float32Array(n).fill(1),
    h:new Float32Array(n).fill(0.5),
    rough:new Float32Array(n).fill(0.82),
    metal:new Float32Array(n).fill(0),
    emis:new Float32Array(n).fill(0)
  };
}

function put(t,x,y,col,a,h,rough,metal,emis,ao){
  x=((x%S)+S)%S;y=((y%S)+S)%S;
  const i=y*S+x;a=a==null?1:a;
  t.r[i]+=(col[0]-t.r[i])*a;
  t.g[i]+=(col[1]-t.g[i])*a;
  t.b[i]+=(col[2]-t.b[i])*a;
  if(h!=null)t.h[i]+=(h-t.h[i])*a;
  if(rough!=null)t.rough[i]+=(rough-t.rough[i])*a;
  if(metal!=null)t.metal[i]+=(metal-t.metal[i])*a;
  if(emis!=null)t.emis[i]=Math.max(t.emis[i],emis*a);
  if(ao!=null)t.ao[i]=Math.min(t.ao[i],mix(1,ao,a));
}

function drawLine(t,x0,y0,x1,y1,col,a,h,emis){
  const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;
  for(let i=0;i<=n;i++){
    const px=Math.round(x0+(x1-x0)*i/n),py=Math.round(y0+(y1-y0)*i/n);
    put(t,px,py,col,a,h,null,null,emis,h!=null&&h<0.3?0.45:null);
  }
}

// Zone palettes matching tex.js artistic identity, enriched for grounded PBR
const ZP=[null,
  {c1:[198,162,92],c2:[232,202,132],ink:[48,30,18],mortar:[124,96,58],hmin:34,hmax:58,wmin:46,wmax:108,crack:0.42,f1:[156,128,78],f2:[196,166,108],ce:[102,78,48],rough:0.84,seal:[255,204,96],door:[148,108,58]},
  {c1:[82,108,76],c2:[118,136,98],ink:[18,32,20],mortar:[52,68,46],hmin:36,hmax:64,wmin:48,wmax:116,crack:0.35,f1:[66,90,56],f2:[94,116,74],ce:[42,60,40],rough:0.74,seal:[150,255,140],door:[90,106,62]},
  {c1:[86,118,158],c2:[132,164,204],ink:[16,26,52],mortar:[56,78,112],hmin:40,hmax:68,wmin:54,wmax:120,crack:0.48,f1:[68,96,132],f2:[104,136,174],ce:[36,52,82],rough:0.42,seal:[142,216,255],door:[72,94,126]},
  {c1:[162,64,62],c2:[202,96,86],ink:[40,12,14],mortar:[66,26,26],hmin:28,hmax:46,wmin:44,wmax:92,crack:0.32,f1:[112,50,50],f2:[148,72,66],ce:[64,24,28],rough:0.78,seal:[255,124,78],door:[126,50,48]},
  {c1:[78,54,118],c2:[116,82,158],ink:[20,8,40],mortar:[48,28,82],hmin:40,hmax:72,wmin:52,wmax:122,crack:0.36,f1:[58,38,92],f2:[86,60,126],ce:[32,16,52],rough:0.62,seal:[222,144,255],door:[96,60,130]}
];

function genWall(z,seed){
  const t=makeBuf(),r=rng(seed),P=ZP[z];
  const n1=makeNoise(r,32),n2=makeNoise(r,8),n3=makeNoise(r,4);
  const rows=[];let y=0;
  while(y<S){let h=P.hmin+Math.floor(r()*(P.hmax-P.hmin));if(S-y<P.hmin+8)h=S-y;rows.push([y,h]);y+=h;}
  if(rows.length>1&&rows[rows.length-1][1]<P.hmin){const l=rows.pop();rows[rows.length-1][1]+=l[1];}
  for(const [ry,rh] of rows){
    let x=Math.floor(r()*S),left=S;
    while(left>0){
      let w=P.wmin+Math.floor(r()*(P.wmax-P.wmin));if(left-w<P.wmin)w=left;left-=w;
      const base=mix3(P.c1,P.c2,r()),tone=0.84+r()*0.28,blockH=0.62+r()*0.24;
      for(let yy=0;yy<rh;yy++){
        for(let xx=0;xx<w;xx++){
          const px=(x+xx)%S,py=ry+yy,edge=Math.min(xx,yy,w-1-xx,rh-1-yy);
          const nv=0.78+0.26*n1(px,py)+0.12*n2(px,py)+0.06*n3(px,py);
          if(edge<=1){
            put(t,px,py,P.ink,1,0.12,0.95,0,0,0.42);continue;
          }
          if(edge<=3){
            put(t,px,py,P.mortar,1,0.28,0.92,0,0,0.68);continue;
          }
          const bevel=edge<8?(edge-3)/5:1;
          let k=tone*nv*(1.04-0.14*(yy/rh));
          if(yy<=6||xx<=6)k*=1.08;
          if(yy>=rh-7||xx>=w-7)k*=0.86;
          const ht=mix(0.32,blockH,bevel)+(n2(px,py)-0.5)*0.12+(n3(px,py)-0.5)*0.06;
          const rg=clamp(P.rough+(n2(px,py)-0.5)*0.18,0.2,0.96);
          put(t,px,py,[base[0]*k,base[1]*k,base[2]*k],1,ht,rg,0,0,mix(0.74,1.0,bevel));
        }
      }
      if(r()<P.crack){
        let cx=x+10+r()*(w-20),cy=ry+8+r()*(rh-16);
        for(let s=0;s<7+r()*8;s++){
          const nx=cx+(r()-0.5)*14,ny=cy+4+r()*8;
          drawLine(t,cx|0,cy|0,nx|0,ny|0,P.ink,0.8,0.15,z===4?0.45:0);
          cx=nx;cy=ny;if(cy>ry+rh-6)break;
        }
      }
      x+=w;
    }
  }
  // Zone-specific material character
  if(z===1){
    // Subtle corner cobweb threads
    const cx=0,cy=0,c=[232,226,204];
    for(let a=0;a<6;a++){const an=a*Math.PI/11;drawLine(t,cx,cy,Math.cos(an)*64,Math.sin(an)*64,c,0.32,0.6,0);}
  }else if(z===2){
    // Wet creeping moss & vines with specular sheen
    const nm=makeNoise(r,20);
    for(let py=0;py<S;py++)for(let px=0;px<S;px++){
      const v=nm(px,py)+0.38*(py/S)-0.22;
      if(v>0.66){const a=clamp((v-0.66)*4.8,0,0.92);put(t,px,py,mix3([46,124,42],[112,184,64],nm(px*2,py*2)),a,0.78,0.28,0,0,0.9);}
    }
  }else if(z===3){
    // Glacial ice veins & low-roughness crystal facets
    const ni=makeNoise(r,16);
    for(let py=0;py<S;py++)for(let px=0;px<S;px++){
      const v=ni(px,py);
      if(v>0.68){const a=clamp((v-0.68)*3.8,0,0.75);put(t,px,py,[186,232,255],a,0.86,0.16,0.08,0.18,1);}
    }
  }else if(z===4){
    // Glowing magma seams in deep mortar & base warmth
    for(let i=0;i<S*S;i++){
      if(t.h[i]<0.22&&n2(i%S,(i/S)|0)>0.56){
        t.r[i]=255;t.g[i]=126;t.b[i]=38;t.emis[i]=0.92;t.rough[i]=0.35;
      }
    }
  }else if(z===5){
    // Glowing carved arcane runes
    const c=[226,154,255];
    for(let k=0;k<4;k++){
      let rx=32+r()*192,ry=32+r()*192;const sz=14+r()*14;
      for(let s=0;s<4;s++){
        const a=Math.floor(r()*8)*Math.PI/4,nx=rx+Math.cos(a)*sz,ny=ry+Math.sin(a)*sz;
        drawLine(t,rx|0,ry|0,nx|0,ny|0,c,0.92,0.22,0.95);
        drawLine(t,(rx|0)+1,ry|0,(nx|0)+1,ny|0,[154,84,238],0.7,0.26,0.7);
        rx=nx;ry=ny;
      }
    }
  }
  return t;
}

function genFloor(z,seed){
  const t=makeBuf(),r=rng(seed),P=ZP[z];
  const n1=makeNoise(r,24),n2=makeNoise(r,8);
  const pts=[];for(let i=0;i<16;i++)pts.push([r()*S,r()*S,mix3(P.f1,P.f2,r()),0.55+r()*0.22]);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    let b1=1e9,b2=1e9,bc=pts[0][2],bh=0.65;
    for(const p of pts){
      let dx=Math.abs(x-p[0]),dy=Math.abs(y-p[1]);
      dx=Math.min(dx,S-dx);dy=Math.min(dy,S-dy);
      const d=dx*dx+dy*dy;
      if(d<b1){b2=b1;b1=d;bc=p[2];bh=p[3];}else if(d<b2)b2=d;
    }
    const edge=Math.sqrt(b2)-Math.sqrt(b1),nv=0.82+0.24*n1(x,y)+0.1*n2(x,y);
    if(edge<2.4){
      put(t,x,y,P.ink,0.92,0.12,0.95,0,z===4&&nv>1.0?0.35:0,0.45);
    }else if(edge<5.0){
      const k=(edge-2.4)/2.6;
      put(t,x,y,mix3(P.ink,[bc[0]*nv,bc[1]*nv,bc[2]*nv],0.35+0.65*k),1,mix(0.22,bh,k),0.88,0,0,mix(0.62,1,k));
    }else{
      const rg=clamp((z===3?0.28:P.rough-0.06)+(n2(x,y)-0.5)*0.18,0.18,0.92);
      put(t,x,y,[bc[0]*nv,bc[1]*nv,bc[2]*nv],1,bh+(n2(x,y)-0.5)*0.08,rg,0,0,1);
    }
  }
  return t;
}

function genCeil(z,seed){
  const t=makeBuf(),r=rng(seed),P=ZP[z];
  const n1=makeNoise(r,32),n2=makeNoise(r,8);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const nv=0.72+0.34*n1(x,y)+0.12*n2(x,y);
    const rib=(y<14||y>S-14||Math.abs(y-128)<10);
    const seam=(x%64)<3;
    if(rib){
      const k=nv*0.86;
      put(t,x,y,[P.ce[0]*k*1.12,P.ce[1]*k*1.06,P.ce[2]*k],1,0.85,0.86,0,0,0.88);
    }else if(seam){
      put(t,x,y,P.ink,0.85,0.18,0.95,0,0,0.52);
    }else{
      put(t,x,y,[P.ce[0]*nv,P.ce[1]*nv,P.ce[2]*nv],1,0.48+(n2(x,y)-0.5)*0.1,0.9,0,0,0.85);
    }
  }
  return t;
}

function genDoor(z,seed){
  const t=makeBuf(),r=rng(seed),P=ZP[z];
  const n1=makeNoise(r,16),n2=makeNoise(r,4),c=P.door,g=P.seal;
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const u=x/S,v=y/S;
    const pl=Math.floor(u*5),pu=u*5-pl;
    const grain=0.82+0.18*Math.sin(v*46+pl*7+Math.sin(v*10+pl)*2.2)+0.1*(n2(x,y)-0.5);
    const groove=pu<0.055||pu>0.955;
    const frame=u<0.06||u>0.94||v<0.055;
    let col=[c[0]*grain,c[1]*grain,c[2]*grain],ht=0.62+(n2(x,y)-0.5)*0.08,rg=0.72,mt=0,em=0,ao=1;
    if(groove){col=col.map(q=>q*0.32);ht=0.18;ao=0.45;rg=0.92;}
    if(frame){const k=0.58+0.18*n1(x,y);col=[P.c1[0]*k,P.c1[1]*k,P.c1[2]*k];ht=0.82;rg=0.85;ao=0.82;}
    const band=!frame&&(Math.abs(v-0.23)<0.036||Math.abs(v-0.80)<0.036);
    if(band){
      const m=64+36*n2(x,y);col=[m,m*0.96,m*0.92];ht=0.86;rg=0.34;mt=0.86;
      const riv=((x+12)%52)<7&&(Math.abs(v-0.23)<0.015||Math.abs(v-0.80)<0.015);
      if(riv){col=[176,174,168];ht=0.98;rg=0.24;mt=0.94;}
    }
    const dx=u-0.5,dy=v-0.52,rr=Math.hypot(dx,dy);
    if(rr<0.16){
      const ring=Math.abs(rr-0.125)<0.018,core=rr<0.048,ang=Math.atan2(dy,dx);
      const rune=Math.abs(rr-0.086)<0.013&&Math.sin(ang*5)>0.18;
      if(ring||core||rune){col=g;ht=0.94;rg=0.2;mt=0.25;em=core?1.0:(ring?0.92:0.82);}
      else{col=col.map(q=>q*0.42);ht=0.42;ao=0.6;}
    }else if(rr<0.21){
      const f=(0.21-rr)/0.05;
      col=[col[0]+g[0]*f*0.32,col[1]+g[1]*f*0.32,col[2]+g[2]*f*0.32];em=0.22*f;
    }
    put(t,x,y,col,1,ht,rg,mt,em,ao);
  }
  return t;
}

function genTrim(seed){
  const t=makeBuf(),r=rng(seed),n1=makeNoise(r,24),n2=makeNoise(r,8);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const nv=0.78+0.28*n1(x,y)+0.1*n2(x,y);
    const groove=(y%64)<3||(x%128)<3;
    if(groove)put(t,x,y,[44,40,36],1,0.16,0.92,0,0,0.48);
    else put(t,x,y,[154*nv,148*nv,138*nv],1,0.68+(n2(x,y)-0.5)*0.1,0.78,0.04,0,1);
  }
  return t;
}

// Layer 22 boot fallback: warm torchlit stone interior/threshold seen through an open door
// (replaced by the painted door_open_threshold_* maps once they upload). v=0 top.
function genThreshold(seed){
  const t=makeBuf(),r=rng(seed),n1=makeNoise(r,24),n2=makeNoise(r,6);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const u=x/S,v=y/S,nv=0.86+0.2*n1(x,y)+0.08*n2(x,y);
    const dx=u-0.5,dy=(v-0.30)*1.15,rr=Math.hypot(dx,dy);
    const glow=Math.exp(-rr*rr*5.5);               // warm lantern glow high on the back wall
    const jamb=(u<0.11||u>0.89);                    // side stone jambs
    let col,ht,rg=0.8,em=0,ao=1;
    if(v>0.62){                                     // floor in perspective: warm flagstones
      const fy=(v-0.62)/0.38;
      const seam=(Math.abs((fy*7)%1)<0.07)||(Math.abs(((u*6+(Math.floor(fy*7)%2)*0.5)%1))<0.05);
      const k=(0.55+0.55*fy)*nv;
      col=seam?[70,48,26]:[196*k,142*k,84*k];ht=seam?0.25:0.6;ao=seam?0.6:1;em=0.18*glow;
    }else if(jamb){
      const k=nv*0.62;col=[150*k,138*k,120*k];ht=0.8;ao=0.8;
    }else{
      const k=nv*(0.42+0.75*glow);col=[188*k,146*k,96*k];ht=0.55;em=0.55*glow;rg=0.74;
      if((y%28)<2){col=col.map(q=>q*0.55);ht=0.3;ao=0.6;}
    }
    put(t,x,y,col,1,ht,rg,0,em,ao);
  }
  return t;
}

function genTimber(seed){
  const t=makeBuf(),r=rng(seed),n2=makeNoise(r,6);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
    const u=x/S,v=y/S,grain=0.76+0.24*Math.sin(v*54+Math.sin(u*12)*2.6)+0.1*(n2(x,y)-0.5);
    const seam=(x%64)<3;
    put(t,x,y,seam?[42,26,14]:[134*grain,92*grain,52*grain],1,seam?0.2:0.65+(n2(x,y)-0.5)*0.12,0.76,0,0,seam?0.5:1);
  }
  return t;
}

function packLayer(t,albedoOut,normalOut,rmaOut,layerIdx){
  const stride=S*S*4,base=layerIdx*stride,strength=3.4;
  for(let y=0;y<S;y++){
    const ym=(y-1+S)%S,yp=(y+1)%S;
    for(let x=0;x<S;x++){
      const xm=(x-1+S)%S,xp=(x+1)%S,i=y*S+x,o=base+i*4;
      albedoOut[o]=clamp(t.r[i],0,255)|0;
      albedoOut[o+1]=clamp(t.g[i],0,255)|0;
      albedoOut[o+2]=clamp(t.b[i],0,255)|0;
      albedoOut[o+3]=clamp(t.ao[i]*255,0,255)|0;

      // Sobel normal from heightfield
      const tl=t.h[ym*S+xm],tc=t.h[ym*S+x],tr=t.h[ym*S+xp];
      const ml=t.h[y*S+xm],mr=t.h[y*S+xp];
      const bl=t.h[yp*S+xm],bc=t.h[yp*S+x],br=t.h[yp*S+xp];
      const dx=((tr+2*mr+br)-(tl+2*ml+bl))*strength;
      const dy=((bl+2*bc+br)-(tl+2*tc+tr))*strength;
      let nx=-dx,ny=-dy,nz=1.0;
      const inv=1/Math.hypot(nx,ny,nz);
      nx*=inv;ny*=inv;nz*=inv;
      normalOut[o]=clamp((nx*0.5+0.5)*255,0,255)|0;
      normalOut[o+1]=clamp((ny*0.5+0.5)*255,0,255)|0;
      normalOut[o+2]=clamp((nz*0.5+0.5)*255,0,255)|0;
      normalOut[o+3]=255;

      rmaOut[o]=clamp(t.rough[i]*255,0,255)|0;
      rmaOut[o+1]=clamp(t.metal[i]*255,0,255)|0;
      rmaOut[o+2]=clamp(t.emis[i]*255,0,255)|0;
      rmaOut[o+3]=clamp(t.h[i]*255,0,255)|0;
    }
  }
}

let cached=null;
function build(){
  if(cached)return cached;
  const total=LAYERS*S*S*4;
  const albedo=new Uint8Array(total),normal=new Uint8Array(total),rma=new Uint8Array(total);
  for(let z=1;z<=5;z++){
    packLayer(genWall(z,z*1009+17),albedo,normal,rma,z-1);
    packLayer(genFloor(z,z*773+31),albedo,normal,rma,5+z-1);
    packLayer(genCeil(z,z*521+13),albedo,normal,rma,10+z-1);
    packLayer(genDoor(z,z*337+7),albedo,normal,rma,15+z-1);
  }
  packLayer(genTrim(9101),albedo,normal,rma,20);
  packLayer(genTimber(9203),albedo,normal,rma,21);
  packLayer(genThreshold(9307),albedo,normal,rma,22);
  packLayer(genWall(1,9401),albedo,normal,rma,23);
  packLayer(genFloor(1,9501),albedo,normal,rma,24);
  // layer 25 (torch_bracket) stays alpha=0 until painted sprite uploads
  cached={size:S,layers:LAYERS,albedo,normal,rma};
  return cached;
}

// 2x expansion of one procedural 256 layer into the 512 x 23 boot buffer (separable,
// fixed-point 8-bit weights). Texel centres: dst x maps to src (x+0.5)/2-0.5.
// mode "bilinear" keeps the fallback as smooth as the original 256 maps; "nearest" is faster but blocky.
const EXPAND_MODE="bilinear";
const EXP_I0=new Int32Array(OUT),EXP_I1=new Int32Array(OUT),EXP_W=new Int32Array(OUT);
(function(){
  for(let x=0;x<OUT;x++){
    const f=(x+0.5)*S/OUT-0.5,i0=Math.floor(f);
    EXP_I0[x]=(((i0%S)+S)%S)*4;EXP_I1[x]=((((i0+1)%S)+S)%S)*4;EXP_W[x]=Math.round((f-i0)*256);
  }
})();
const EXP_TMP=new Uint8Array(OUT*S*4);
function expandLayer(src,dst,layer){
  const sBase=layer*S*S*4,dBase=layer*OUT*OUT*4;
  if(EXPAND_MODE==="nearest"){
    for(let y=0;y<OUT;y++){
      const sRow=sBase+(y>>1)*S*4,dRow=dBase+y*OUT*4;
      for(let x=0;x<OUT;x++){
        const so=sRow+(x>>1)*4,doo=dRow+x*4;
        dst[doo]=src[so];dst[doo+1]=src[so+1];dst[doo+2]=src[so+2];dst[doo+3]=src[so+3];
      }
    }
    return;
  }
  const tmp=EXP_TMP;
  // horizontal: 256 rows x 512
  for(let y=0;y<S;y++){
    const sRow=sBase+y*S*4,tRow=y*OUT*4;
    for(let x=0;x<OUT;x++){
      const a=sRow+EXP_I0[x],b=sRow+EXP_I1[x],w=EXP_W[x],o=tRow+x*4;
      tmp[o]=src[a]+(((src[b]-src[a])*w)>>8);
      tmp[o+1]=src[a+1]+(((src[b+1]-src[a+1])*w)>>8);
      tmp[o+2]=src[a+2]+(((src[b+2]-src[a+2])*w)>>8);
      tmp[o+3]=src[a+3]+(((src[b+3]-src[a+3])*w)>>8);
    }
  }
  // vertical: 512 rows
  for(let y=0;y<OUT;y++){
    const r0=(EXP_I0[y]>>2)*OUT*4,r1=(EXP_I1[y]>>2)*OUT*4,w=EXP_W[y],dRow=dBase+y*OUT*4;
    for(let x=0;x<OUT*4;x+=4){
      const a=r0+x,b=r1+x,o=dRow+x;
      dst[o]=tmp[a]+(((tmp[b]-tmp[a])*w)>>8);
      dst[o+1]=tmp[a+1]+(((tmp[b+1]-tmp[a+1])*w)>>8);
      dst[o+2]=tmp[a+2]+(((tmp[b+2]-tmp[a+2])*w)>>8);
      dst[o+3]=tmp[a+3]+(((tmp[b+3]-tmp[a+3])*w)>>8);
    }
  }
}

let cachedBoot=null;
// Instant boot set: procedural 256 layers expanded 2x into 512x512x23 (no network, no stalls).
function buildBoot(){
  if(cachedBoot)return cachedBoot;
  const now=()=>(typeof performance!=="undefined")?performance.now():0;
  const t0=now(),p=build();
  const total=LAYERS*OUT*OUT*4;
  const albedo=new Uint8Array(total),normal=new Uint8Array(total),rma=new Uint8Array(total);
  for(let l=0;l<LAYERS;l++){expandLayer(p.albedo,albedo,l);expandLayer(p.normal,normal,l);expandLayer(p.rma,rma,l);}
  cachedBoot={size:OUT,layers:LAYERS,albedo,normal,rma,procSize:S,buildMs:now()-t0};
  return cachedBoot;
}

// Painted WebP q90 maps (manifest_maze_pbr.json): v=0 top (no Y flip), normal OpenGL +Y.
const PAINTED=[
  {name:"wall_cutblock",layers:[0,1,2,3,4]},
  {name:"floor_terracotta",layers:[5,6,7,8,9]},
  {name:"door_z1",layer:15},{name:"door_z2",layer:16},{name:"door_z3",layer:17},
  {name:"door_z4",layer:18},{name:"door_z5",layer:19},
  {name:"camp_hearth_stone",layer:20},{name:"tavern_timber",layer:21},
  {name:"door_open_threshold",layer:22},
  {name:"wall_cracked",layer:23},{name:"floor_worn",layer:24},
  {name:"torch_bracket",layer:25}
];
const MAPS=["albedo","normal","rme"];
const SIGN_FILE="tavern_sign_emblem.webp";

async function decodeImage(url){
  const res=await fetch(url,{credentials:"same-origin"});
  if(!res.ok)throw new Error("HTTP "+res.status+" "+url);
  const blob=await res.blob();
  if(typeof createImageBitmap==="function"){
    // premultiply none: albedo alpha is AO, sign alpha is coverage
    try{return await createImageBitmap(blob,{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"none"});}
    catch(e){try{return await createImageBitmap(blob);}catch(e2){}}
  }
  const img=new Image();img.decoding="async";
  const u=URL.createObjectURL(blob);
  try{img.src=u;if(img.decode)await img.decode();else await new Promise((ok,bad)=>{img.onload=ok;img.onerror=bad;});}
  finally{setTimeout(()=>URL.revokeObjectURL(u),1000);}
  return img;
}

let paintedPromise=null;
const status={state:"idle",size:OUT,layers:LAYERS,expected:PAINTED.length*MAPS.length+1,uploaded:[],failed:[],sign:false,startedAt:0,doneAt:0};
function paintedUrls(){
  const out=[];for(const p of PAINTED)for(const m of MAPS)out.push(PBR_DIR+p.name+"_"+m+".webp");
  out.push(PBR_DIR+SIGN_FILE);return out;
}

/* Uploads painted maps into the live 512x512x23 arrays via texSubImage3D, a few at a time.
   Procedural boot layers stay visible until each is replaced, so there is no flicker.
   tex = {albedo, normal, rma, setSign(texture)}. Resolves with the status object; never rejects. */
function loadPainted(gl,tex){
  if(paintedPromise)return paintedPromise;
  status.state="loading";status.startedAt=Date.now();
  const jobs=[];
  for(const p of PAINTED)for(const m of MAPS)jobs.push({url:PBR_DIR+p.name+"_"+m+".webp",layers:p.layers||[p.layer],map:m});
  const setUnpack=()=>{
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  };
  const run=async(job)=>{
    let img=null;
    try{
      img=await decodeImage(job.url);
      if(img.width!==OUT||img.height!==OUT)throw new Error("unexpected size "+img.width+"x"+img.height);
      if(gl.isContextLost&&gl.isContextLost())throw new Error("context lost");
      const target=job.map==="albedo"?tex.albedo:(job.map==="normal"?tex.normal:tex.rma);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY,target);
      setUnpack();
      for(const ly of job.layers)gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,ly,OUT,OUT,1,gl.RGBA,gl.UNSIGNED_BYTE,img);
      const err=gl.getError();
      if(err!==gl.NO_ERROR)throw new Error("GL error 0x"+err.toString(16));
      status.uploaded.push(job.url);
    }catch(e){status.failed.push({url:job.url,error:String(e&&e.message||e)});}
    finally{if(img&&img.close)try{img.close();}catch(e){}}
  };
  const runSign=async()=>{
    const url=PBR_DIR+SIGN_FILE;let img=null;
    try{
      img=await decodeImage(url);
      if(gl.isContextLost&&gl.isContextLost())throw new Error("context lost");
      const t=gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D,t);
      setUnpack();
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      const err=gl.getError();
      if(err!==gl.NO_ERROR){gl.deleteTexture(t);throw new Error("GL error 0x"+err.toString(16));}
      if(tex.setSign)tex.setSign(t);
      status.sign=true;status.uploaded.push(url);
    }catch(e){status.failed.push({url,error:String(e&&e.message||e)});}
    finally{if(img&&img.close)try{img.close();}catch(e){}}
  };
  paintedPromise=(async()=>{
    const q=jobs.slice();
    const worker=async()=>{while(q.length){await run(q.shift());await new Promise(r=>setTimeout(r,0));}};
    try{
      await Promise.all([worker(),worker(),runSign()]);
      for(const t of [tex.albedo,tex.normal,tex.rma]){gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);}
      gl.bindTexture(gl.TEXTURE_2D_ARRAY,null);
    }catch(e){status.failed.push({url:"(mipmap)",error:String(e&&e.message||e)});}
    status.doneAt=Date.now();
    status.state=status.failed.length?"failed":"done";
    return status;
  })();
  return paintedPromise;
}

root.SOTA_PBR={S,LAYERS,OUT,build,buildBoot,loadPainted,paintedStatus:status,paintedUrls,PAINTED};

})(typeof window!=="undefined"?window:globalThis);
