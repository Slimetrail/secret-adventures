/* Secret of the Adventure - WO-SA2-MAZE-GFX Zero-Dependency WebGL2 3D PBR Maze Renderer.
   16x16 chunked masonry corridors, vaulted ceilings + ribs, recessed 3D doors, campsite hearths +
   Safe posts, recessed 3D voussoir tavern archways, dynamic flickering torch + 4 local point lights,
   per-zone atmospheric fog, and drifting dust motes. Seamless fallback if WebGL2 is unavailable. */
(function(root){
"use strict";

const CHUNK=16,WALL_H=1.0,VAULT_H=1.22,EYE_H=0.50,STRIDE=15; // pos3 norm3 tan3 uv2 layer1 tint3

const VS_PBR=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNorm;
layout(location=2) in vec3 aTan;
layout(location=3) in vec2 aUv;
layout(location=4) in float aLayer;
layout(location=5) in vec3 aTint;
uniform mat4 uViewProj;
uniform mat4 uModel;
out vec3 vWorldPos;
out vec3 vNorm;
out vec3 vTan;
out vec2 vUv;
out float vLayer;
out vec3 vTint;
void main(){
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  mat3 nm = mat3(uModel);
  vNorm = normalize(nm * aNorm);
  vTan = normalize(nm * aTan);
  vUv = aUv;
  vLayer = aLayer;
  vTint = aTint;
  gl_Position = uViewProj * wp;
}`;

const FS_PBR=`#version 300 es
precision highp float;
precision highp sampler2DArray;
in vec3 vWorldPos;
in vec3 vNorm;
in vec3 vTan;
in vec2 vUv;
in float vLayer;
in vec3 vTint;
uniform sampler2DArray uAlbedo;
uniform sampler2DArray uNormal;
uniform sampler2DArray uRma;
uniform vec3 uCamPos;
uniform vec3 uTorchPos;
uniform vec3 uTorchCol;
uniform float uTorchInt;
uniform vec3 uFogCol;
uniform float uFogDensity;
uniform float uAmb;
uniform float uGlowMul;
uniform float uTime;
uniform int uLightCount;
uniform vec4 uLightPos[4]; // xyz, radius
uniform vec4 uLightCol[4]; // rgb, intensity
out vec4 fragColor;

vec3 calcPoint(vec3 Lpos, vec3 Lcol, float Lint, vec3 P, vec3 N, vec3 V, vec3 albedo, float rough, float metal){
  vec3 toL = Lpos - P;
  float dist = length(toL);
  vec3 L = toL / max(dist, 0.001);
  float effDist = max(dist, 0.72);
  float atten = Lint / (1.0 + 0.24 * effDist + 0.14 * effDist * effDist);
  float ndl = max(dot(N, L), 0.0);
  vec3 H = normalize(L + V);
  float specPow = mix(96.0, 10.0, rough * rough);
  float spec = pow(max(dot(N, H), 0.0), specPow) * mix(0.95, 0.12, rough);
  vec3 F0 = mix(vec3(0.05), albedo, metal);
  vec3 diff = albedo * (1.0 - metal * 0.75) * ndl;
  return (diff + F0 * spec * 1.8) * Lcol * atten;
}

void main(){
  vec3 uvw = vec3(vUv, vLayer);
  vec4 albS = texture(uAlbedo, uvw);
  vec3 nMap = texture(uNormal, uvw).xyz * 2.0 - 1.0;
  vec4 rma = texture(uRma, uvw);
  // WO-SA-CAMP-SIGN-ORIENT: camp lantern glass marks itself with a negative blue tint (no other
  // geometry uses vTint.b < 0); it renders as a warm self-lit amber core with no texture detail.
  bool isTorch = vLayer > 24.5;
  if(isTorch && albS.a < 0.35) discard;
  bool lanternGlass = vTint.b < 0.0;
  vec3 albedo = lanternGlass ? vec3(1.0, 0.74, 0.32) : albS.rgb * vTint;
  float ao = isTorch ? 1.0 : albS.a;
  float rough = clamp(rma.r, 0.12, 0.98);
  float metal = rma.g;
  float emis = lanternGlass ? 1.0 : rma.b;

  vec3 N0 = normalize(vNorm);
  vec3 T = normalize(vTan - N0 * dot(vTan, N0));
  vec3 B = cross(N0, T);
  vec3 N = normalize(T * nMap.x + B * nMap.y + N0 * nMap.z);
  vec3 V = normalize(uCamPos - vWorldPos);

  // Subtle floor/ceiling vertical AO + hemisphere bounce
  float vAo = 0.72 + 0.28 * sin(clamp(vWorldPos.y / 1.22, 0.0, 1.0) * 3.14159);
  vec3 hemi = mix(uFogCol * 0.55, uFogCol * 1.25 + vec3(0.06, 0.05, 0.04), N.y * 0.5 + 0.5);
  vec3 col = albedo * hemi * (uAmb * 1.45) * ao * vAo;

  // Player flickering torch
  col += calcPoint(uTorchPos, uTorchCol, uTorchInt, vWorldPos, N, V, albedo, rough, metal) * ao;

  // Up to 4 nearest world point lights (campsites + tavern archway sconces)
  for(int i=0; i<4; i++){
    if(i >= uLightCount) break;
    col += calcPoint(uLightPos[i].xyz, uLightCol[i].rgb, uLightCol[i].w, vWorldPos, N, V, albedo, rough, metal) * ao;
  }

  // Emissive runes, lava seams, door seals, glowing hearths
  float pulse = 0.86 + 0.14 * sin(uTime * 3.2 + vWorldPos.x * 1.7 + vWorldPos.z * 1.3);
  col += albedo * emis * (1.25 * (isTorch ? max(uGlowMul, 1.35) : uGlowMul) * pulse);

  // Exponential depth fog
  float dist = length(uCamPos - vWorldPos);
  float fogK = 1.0 - exp(-dist * uFogDensity * 1.08);
  col = mix(col, uFogCol, clamp(fogK, 0.0, 0.96));

  // Gentle highlight rolloff + Filmic/Reinhard tone lift so close walls never overexpose yellow
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  if(luma > 0.85){ col *= (0.85 + 0.35 * (luma - 0.85) / (1.0 + (luma - 0.85))) / luma; }
  col = col / (vec3(1.0) + col * 0.34);
  fragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(0.95)), 1.0);
}`;

// Dedicated shader for recessed tavern archway art quad (uses real art6/seam/archway-tavern-128.png)
const VS_ARCH=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUv;
uniform mat4 uViewProj;
out vec3 vWorldPos;
out vec2 vUv;
void main(){
  vWorldPos = aPos;
  vUv = aUv;
  gl_Position = uViewProj * vec4(aPos, 1.0);
}`;

const FS_ARCH=`#version 300 es
precision highp float;
in vec3 vWorldPos;
in vec2 vUv;
uniform sampler2D uArchTex;
uniform vec3 uCamPos;
uniform vec3 uTorchPos;
uniform vec3 uTorchCol;
uniform float uTorchInt;
uniform vec3 uFogCol;
uniform float uFogDensity;
uniform float uAmb;
uniform float uTime;
out vec4 fragColor;
void main(){
  vec4 s = texture(uArchTex, vUv);
  float dist = length(uCamPos - vWorldPos);
  float effDist = max(dist, 0.72);
  float att = uTorchInt / (1.0 + 0.24 * effDist + 0.14 * effDist * effDist);
  float glow = s.a * (0.92 + 0.08 * sin(uTime * 3.8));
  vec3 hemi = uFogCol * 0.95 + vec3(0.05, 0.04, 0.03);
  vec3 col = s.rgb * (hemi * (uAmb * 1.45) + uTorchCol * att * 0.45 + vec3(1.0, 0.88, 0.68) * (0.62 * glow));
  float fogK = 1.0 - exp(-dist * uFogDensity * 1.08);
  col = mix(col, uFogCol, clamp(fogK, 0.0, 0.96));
  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  if(luma > 0.85){ col *= (0.85 + 0.35 * (luma - 0.85) / (1.0 + (luma - 0.85))) / luma; }
  col = col / (vec3(1.0) + col * 0.34);
  fragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(0.95)), 1.0);
}`;

// WO-SA2-MAZE-PBR-WIRE: alpha-blended tavern hanging-sign emblem (tavern_sign_emblem.webp, straight alpha)
const VS_SIGN=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=3) in vec2 aUv; // PBR stride-15 layout: uv at location 3
uniform mat4 uViewProj;
out vec3 vWorldPos;
out vec2 vUv;
void main(){
  vWorldPos = aPos;
  vUv = aUv;
  gl_Position = uViewProj * vec4(aPos, 1.0);
}`;

const FS_SIGN=`#version 300 es
precision highp float;
in vec3 vWorldPos;
in vec2 vUv;
uniform sampler2D uSignTex;
uniform vec3 uCamPos;
uniform vec3 uTorchPos;
uniform vec3 uTorchCol;
uniform float uTorchInt;
uniform vec3 uFogCol;
uniform float uFogDensity;
uniform float uAmb;
out vec4 fragColor;
void main(){
  vec4 s = texture(uSignTex, vUv);
  if(s.a < 0.02) discard;
  float dist = length(uCamPos - vWorldPos);
  float td = length(uTorchPos - vWorldPos);
  float att = uTorchInt / (1.0 + 0.22 * td + 0.12 * td * td);
  // Painted sign is already lit; add gentle torch response without blowing out the lantern halo
  vec3 col = s.rgb * (0.62 + 0.30 * uAmb + 0.22 * att * uTorchCol);
  float fogK = 1.0 - exp(-dist * uFogDensity);
  col = mix(col, uFogCol, clamp(fogK, 0.0, 0.92));
  col = col / (vec3(1.0) + col * 0.22);
  fragColor = vec4(clamp(col, 0.0, 1.0), s.a);
}`;

// Animated campfire flames shader
const VS_FLAME=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec2 aUv;
layout(location=2) in float aPhase;
uniform mat4 uViewProj;
uniform float uTime;
out vec2 vUv;
out float vPhase;
out vec3 vWorldPos;
void main(){
  vec3 p = aPos;
  float sway = sin(uTime * 7.5 + aPhase + p.y * 9.0) * 0.035 * aUv.y;
  p.x += sway;
  p.z += cos(uTime * 6.2 + aPhase) * 0.025 * aUv.y;
  vWorldPos = p;
  vUv = aUv;
  vPhase = aPhase;
  gl_Position = uViewProj * vec4(p, 1.0);
}`;

const FS_FLAME=`#version 300 es
precision highp float;
in vec2 vUv;
in float vPhase;
in vec3 vWorldPos;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uFogCol;
uniform float uFogDensity;
out vec4 fragColor;
void main(){
  vec2 uv = vUv;
  float w = 1.0 - uv.y;
  float dx = abs(uv.x - 0.5) * 2.0;
  float lick = 0.08 * sin(uTime * 11.0 + uv.y * 8.0 + vPhase);
  float shape = smoothstep(w * 0.92 + lick, w * 0.25, dx) * smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.55, uv.y);
  if(shape < 0.04) discard;
  vec3 col = mix(vec3(1.0, 0.34, 0.06), vec3(1.0, 0.92, 0.52), clamp(shape * 1.15 - uv.y * 0.35, 0.0, 1.0));
  float dist = length(uCamPos - vWorldPos);
  float fogK = 1.0 - exp(-dist * uFogDensity);
  col = mix(col, uFogCol, clamp(fogK * 0.65, 0.0, 0.85));
  fragColor = vec4(col, shape * 0.92);
}`;

// Drifting torchlight dust motes shader
const VS_MOTE=`#version 300 es
precision highp float;
layout(location=0) in vec3 aSeed;
uniform mat4 uViewProj;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uDpr;
out float vAlpha;
void main(){
  vec3 rel = fract(aSeed + vec3(
    sin(uTime * 0.14 + aSeed.y * 19.0) * 0.04,
    uTime * (0.025 + aSeed.z * 0.02),
    cos(uTime * 0.12 + aSeed.x * 17.0) * 0.04
  )) - 0.5;
  vec3 wp = vec3(uCamPos.x + rel.x * 9.0, 0.08 + (rel.y + 0.5) * 1.05, uCamPos.z + rel.z * 9.0);
  vec4 clip = uViewProj * vec4(wp, 1.0);
  gl_Position = clip;
  float dist = length(wp - uCamPos);
  gl_PointSize = clamp((7.5 * uDpr) / max(0.8, dist), 1.5, 9.0);
  float tw = 0.55 + 0.45 * sin(uTime * 2.8 + aSeed.x * 41.0 + aSeed.z * 23.0);
  vAlpha = clamp(1.0 - dist / 6.5, 0.0, 1.0) * tw * 0.55;
}`;

const FS_MOTE=`#version 300 es
precision highp float;
in float vAlpha;
uniform vec3 uMoteCol;
out vec4 fragColor;
void main(){
  if(vAlpha <= 0.01) discard;
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d) * 2.0;
  if(r > 1.0) discard;
  float a = (1.0 - r * r) * vAlpha;
  fragColor = vec4(uMoteCol, a);
}`;

function compile(gl,type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error("SOTA_GL shader:",gl.getShaderInfoLog(s));gl.deleteShader(s);return null;}
  return s;
}
function link(gl,vs,fs){
  const s1=compile(gl,gl.VERTEX_SHADER,vs),s2=compile(gl,gl.FRAGMENT_SHADER,fs);
  if(!s1||!s2)return null;
  const p=gl.createProgram();gl.attachShader(p,s1);gl.attachShader(p,s2);gl.linkProgram(p);
  gl.deleteShader(s1);gl.deleteShader(s2);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.error("SOTA_GL link:",gl.getProgramInfoLog(p));gl.deleteProgram(p);return null;}
  return p;
}

function mat4Mul(a,b){
  const o=new Float32Array(16);
  for(let c=0;c<4;c++)for(let r=0;r<4;r++){
    o[c*4+r]=a[0*4+r]*b[c*4+0]+a[1*4+r]*b[c*4+1]+a[2*4+r]*b[c*4+2]+a[3*4+r]*b[c*4+3];
  }
  return o;
}
function mat4Persp(fovY,asp,near,far){
  const f=1/Math.tan(fovY/2),nf=1/(near-far),o=new Float32Array(16);
  o[0]=f/asp;o[5]=f;o[10]=(far+near)*nf;o[11]=-1;o[14]=2*far*near*nf;return o;
}
function mat4Look(ex,ey,ez,tx,ty,tz){
  let zx=ex-tx,zy=ey-ty,zz=ez-tz,l=Math.hypot(zx,zy,zz)||1;zx/=l;zy/=l;zz/=l;
  let xx=0*zz-1*zy,xy=1*zx-0*zz,xz=0*zy-0*zx; // up=(0,1,0) x z
  xx=zz;xy=0;xz=-zx;l=Math.hypot(xx,xy,xz)||1;xx/=l;xy/=l;xz/=l;
  const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;
  const o=new Float32Array(16);
  o[0]=xx;o[1]=yx;o[2]=zx;o[3]=0;
  o[4]=xy;o[5]=yy;o[6]=zy;o[7]=0;
  o[8]=xz;o[9]=yz;o[10]=zz;o[11]=0;
  o[12]=-(xx*ex+xy*ey+xz*ez);
  o[13]=-(yx*ex+yy*ey+yz*ez);
  o[14]=-(zx*ex+zy*ey+zz*ez);
  o[15]=1;return o;
}
const ID4=new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);

// Mesh builder helper
function makeBuilder(){
  const v=[],idx=[];
  function quad(p0,p1,p2,p3,n,t,u0,v0,u1,v1,layer,tint){
    const base=v.length/STRIDE,tr=tint?tint[0]:1,tg=tint?tint[1]:1,tb=tint?tint[2]:1;
    v.push(
      p0[0],p0[1],p0[2],n[0],n[1],n[2],t[0],t[1],t[2],u0,v0,layer,tr,tg,tb,
      p1[0],p1[1],p1[2],n[0],n[1],n[2],t[0],t[1],t[2],u1,v0,layer,tr,tg,tb,
      p2[0],p2[1],p2[2],n[0],n[1],n[2],t[0],t[1],t[2],u1,v1,layer,tr,tg,tb,
      p3[0],p3[1],p3[2],n[0],n[1],n[2],t[0],t[1],t[2],u0,v1,layer,tr,tg,tb
    );
    idx.push(base,base+1,base+2,base,base+2,base+3);
  }
  function box(x0,y0,z0,x1,y1,z1,layer,tint){
    quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],[1,0,0],0,1,1,0,layer,tint);
    quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],[-1,0,0],0,1,1,0,layer,tint);
    quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],[0,0,-1],0,1,1,0,layer,tint);
    quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],[0,0,1],0,1,1,0,layer,tint);
    quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],[1,0,0],0,0,1,1,layer,tint);
    quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],[1,0,0],0,0,1,1,layer,tint);
  }
  return {v,idx,quad,box};
}

function uploadMesh(gl,b){
  if(!b.idx.length)return null;
  const vao=gl.createVertexArray(),vbo=gl.createBuffer(),ibo=gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,vbo);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(b.v),gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);
  const use32=b.v.length/STRIDE>65535;
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,use32?new Uint32Array(b.idx):new Uint16Array(b.idx),gl.STATIC_DRAW);
  const bs=STRIDE*4;
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,bs,0);
  gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,bs,12);
  gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,bs,24);
  gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,2,gl.FLOAT,false,bs,36);
  gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,1,gl.FLOAT,false,bs,44);
  gl.enableVertexAttribArray(5);gl.vertexAttribPointer(5,3,gl.FLOAT,false,bs,48);
  gl.bindVertexArray(null);
  return {vao,vbo,ibo,count:b.idx.length,tris:(b.idx.length/3)|0,type:use32?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT};
}

let gl=null,cv=null,ctxData=null;
let progPbr=null,progArch=null,progFlame=null,progMote=null,progSign=null;
let texAlb=null,texNorm=null,texRma=null,texArch=null,archTexZone=0,texSign=null;
let paintedReady=null,bootInfo={size:0,layers:0,bootMs:0};
let chunks=[],doors=[],archQuads=[],signMesh=null,flameMesh=null,moteVao=null,moteVbo=null,moteCount=120;
let worldLights=[]; // {x,y,z,r,g,b,i,kind,phase}
let active=false,dpr=1,lastStats={active:false,drawCalls:0,triangles:0,visibleChunks:0,width:0,height:0,dpr:1,lightsActive:0};

const Z_TINT=[null,[1.02,0.96,0.86],[0.88,1.02,0.88],[0.86,0.96,1.08],[1.08,0.84,0.82],[0.94,0.84,1.08]];
const Z_WALL_TINT=[null,[1.139,0.971,0.582],[0.531,0.634,0.466],[0.569,0.725,0.932],[0.971,0.44,0.414],[0.505,0.349,0.712]];
function cellHash(x,y,salt){
  let h=((x*374761393)^(y*668265263)^(salt*2147483647))>>>0;
  h=Math.imul(h^(h>>>13),1274126177)>>>0;
  return ((h^(h>>>16))>>>0)/4294967296;
}
const Z_MOTE=[null,[1.0,0.88,0.58],[0.64,0.98,0.58],[0.72,0.92,1.0],[1.0,0.54,0.22],[0.86,0.62,1.0]];

function makeTexArray(gl,data,size,layers,aniso){
  const t=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);
  gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,size,size,layers,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_S,gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_WRAP_T,gl.REPEAT);
  if(aniso)gl.texParameterf(gl.TEXTURE_2D_ARRAY,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  return t;
}

function uploadArchTex(z){
  if(!gl||!ctxData||!ctxData.ARCH)return;
  const A=ctxData.ARCH;
  if(!A.ready||!A.tint[z])return;
  if(archTexZone===z&&texArch)return;
  if(!texArch)texArch=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texArch);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,A.size,A.size,0,gl.RGBA,gl.UNSIGNED_BYTE,A.tint[z]);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  archTexZone=z;
}

function buildWorld(d){
  const {M,G,solid,bzone,doorRoom,archB,SEAMS}=d;
  const cCount=Math.ceil(G/CHUNK);
  const grid=[];
  for(let cy=0;cy<cCount;cy++)for(let cx=0;cx<cCount;cx++)grid.push({cx,cy,b:makeBuilder()});
  const getB=(bx,by)=>grid[((by/CHUNK)|0)*cCount+((bx/CHUNK)|0)].b;

  const isOpen=(bx,by)=>{
    if(bx<0||by<0||bx>=G||by>=G)return false;
    const bi=by*G+bx;
    return solid[bi]===0&&doorRoom[bi]<0&&archB[bi]<0;
  };

  // 1. Static chunked corridor walls, pilasters, plinths, cornices, flagstone floors, vaulted ceilings + ribs
  for(let by=0;by<G;by++){
    for(let bx=0;bx<G;bx++){
      if(!isOpen(bx,by))continue;
      const b=getB(bx,by),z=bzone[by*G+bx]||1,zt=Z_TINT[z];
      const wLayer=z-1,fLayer=5+z-1,cLayer=10+z-1;
      const uOff=(((bx*13+by*7)&3)*0.25);

      // Flagstone floor
      const fl=cellHash(bx,by,11)<0.08?24:fLayer;
      b.quad([bx,0,by+1],[bx+1,0,by+1],[bx+1,0,by],[bx,0,by],[0,1,0],[1,0,0],0,0,1,1,fl,[1,1,1]);

      // Barrel-vaulted ceiling (oriented along open axis) + cross-rib beam
      const openNS=isOpen(bx,by-1)||isOpen(bx,by+1);
      const openEW=isOpen(bx-1,by)||isOpen(bx+1,by);
      const segs=4;
      if(openNS&&!openEW){
        for(let s=0;s<segs;s++){
          const t0=s/segs,t1=(s+1)/segs;
          const x0=bx+t0,x1=bx+t1;
          const y0=WALL_H-0.02+Math.sin(t0*Math.PI)*(VAULT_H-WALL_H+0.02);
          const y1=WALL_H-0.02+Math.sin(t1*Math.PI)*(VAULT_H-WALL_H+0.02);
          const nx=(y1-y0),ny=-(x1-x0),nl=Math.hypot(nx,ny)||1;
          b.quad([x0,y0,by],[x1,y1,by],[x1,y1,by+1],[x0,y0,by+1],[nx/nl,ny/nl,0],[0,0,1],t0,0,t1,1,cLayer,[1,1,1]);
        }
        // Transverse stone/timber rib at north edge of block
        b.box(bx+0.02,WALL_H-0.06,by,bx+0.98,WALL_H+0.04,by+0.09,21,zt);
      }else{
        for(let s=0;s<segs;s++){
          const t0=s/segs,t1=(s+1)/segs;
          const z0=by+t0,z1=by+t1;
          const y0=WALL_H-0.02+Math.sin(t0*Math.PI)*(VAULT_H-WALL_H+0.02);
          const y1=WALL_H-0.02+Math.sin(t1*Math.PI)*(VAULT_H-WALL_H+0.02);
          const nz=(y1-y0),ny=-(z1-z0),nl=Math.hypot(nz,ny)||1;
          b.quad([bx+1,y0,z0],[bx+1,y1,z1],[bx,y1,z1],[bx,y0,z0],[0,ny/nl,nz/nl],[1,0,0],t0,0,t1,1,cLayer,[1,1,1]);
        }
        if(openEW)b.box(bx,WALL_H-0.06,by+0.02,bx+0.09,WALL_H+0.04,by+0.98,21,zt);
      }

      // Exposed solid walls + base plinth + upper cornice + pilasters
      const faces=[
        [0,-1, [bx,0,by],[bx+1,0,by],[bx+1,WALL_H,by],[bx,WALL_H,by], [0,0,1],[1,0,0],
          [bx,0,by,bx+1,0.10,by+0.045], [bx,0.91,by,bx+1,WALL_H,by+0.05], [bx,0,by,bx+0.075,WALL_H,by+0.04]],
        [0, 1, [bx+1,0,by+1],[bx,0,by+1],[bx,WALL_H,by+1],[bx+1,WALL_H,by+1], [0,0,-1],[-1,0,0],
          [bx,0,by+0.955,bx+1,0.10,by+1], [bx,0.91,by+0.95,bx+1,WALL_H,by+1], [bx+0.925,0,by+0.96,bx+1,WALL_H,by+1]],
        [-1,0, [bx,0,by+1],[bx,0,by],[bx,WALL_H,by],[bx,WALL_H,by+1], [1,0,0],[0,0,-1],
          [bx,0,by,bx+0.045,0.10,by+1], [bx,0.91,by,bx+0.05,WALL_H,by+1], [bx,0,by,bx+0.04,WALL_H,by+0.075]],
        [ 1,0, [bx+1,0,by],[bx+1,0,by+1],[bx+1,WALL_H,by+1],[bx+1,WALL_H,by], [-1,0,0],[0,0,1],
          [bx+0.955,0,by,bx+1,0.10,by+1], [bx+0.95,0.91,by,bx+1,WALL_H,by+1], [bx+0.96,0,by+0.925,bx+1,WALL_H,by+1]]
      ];
      const wt=Z_WALL_TINT[z]||Z_WALL_TINT[1];
      for(let fi=0;fi<faces.length;fi++){
        const f=faces[fi],nx=bx+f[0],ny=by+f[1];
        if(nx<0||ny<0||nx>=G||ny>=G||solid[ny*G+nx]!==1)continue;
        const wl=cellHash(bx*4+fi,by,23)<0.08?23:wLayer;
        b.quad(f[2],f[3],f[4],f[5],f[6],f[7],uOff,1,uOff+1,0,wl,wt);
        const pl=f[8],cn=f[9],pi=f[10];
        b.box(pl[0],pl[1],pl[2],pl[3],pl[4],pl[5],20,zt);
        b.box(cn[0],cn[1],cn[2],cn[3],cn[4],cn[5],20,zt);
        b.box(pi[0],pi[1],pi[2],pi[3],pi[4],pi[5],20,zt);
      }
    }
  }

  // 2. Recessed 3D Doorframes (85 rooms) + dynamic swinging door leaf
  doors=[];
  for(let by=0;by<G;by++){
    for(let bx=0;bx<G;bx++){
      const rid=doorRoom[by*G+bx];
      if(rid<0)continue;
      const z=M.rooms[rid].z||1,zt=Z_TINT[z],b=getB(bx,by);
      // Find which side faces the open corridor
      let dir=-1;
      const nb=[[0,-1],[1,0],[0,1],[-1,0]];
      for(let k=0;k<4;k++)if(isOpen(bx+nb[k][0],by+nb[k][1])){dir=k;break;}
      if(dir<0)continue;
      const ns=(dir===0||dir===2);
      const faceZ=dir===0?by:(dir===2?by+1:by+0.5);
      const faceX=dir===3?bx:(dir===1?bx+1:bx+0.5);
      const rec=0.18;
      // Stone jambs & lintel baked into chunk
      if(ns){
        const z0=dir===0?by:by+1-rec,z1=dir===0?by+rec:by+1;
        b.box(bx,0,z0,bx+0.12,WALL_H,z1,20,zt);
        b.box(bx+0.88,0,z0,bx+1,WALL_H,z1,20,zt);
        b.box(bx,0.86,z0,bx+1,WALL_H,z1,20,zt);
        b.quad([bx+0.12,0,z1],[bx+0.88,0,z1],[bx+0.88,0,z0],[bx+0.12,0,z0],[0,1,0],[1,0,0],0,0,1,1,5+z-1,[0.6,0.6,0.6]);
      }else{
        const x0=dir===3?bx:bx+1-rec,x1=dir===3?bx+rec:bx+1;
        b.box(x0,0,by,x1,WALL_H,by+0.12,20,zt);
        b.box(x0,0,by+0.88,x1,WALL_H,by+1,20,zt);
        b.box(x0,0.86,by,x1,WALL_H,by+1,20,zt);
        b.quad([x0,0,by+0.88],[x1,0,by+0.88],[x1,0,by+0.12],[x0,0,by+0.12],[0,1,0],[1,0,0],0,0,1,1,5+z-1,[0.6,0.6,0.6]);
      }
      // Build door leaf mesh in local hinge space (width 0.76, height 0.86, thickness 0.05)
      const lb=makeBuilder();
      lb.box(0,0,-0.025,0.76,0.86,0.025,15+z-1,[1,1,1]);
      const leafMesh=uploadMesh(gl,lb);
      const hx=dir===0?bx+0.12:(dir===2?bx+0.88:(dir===3?bx+rec:bx+1-rec));
      const hz=dir===0?by+rec:(dir===2?by+1-rec:(dir===1?by+0.12:by+0.88));
      const baseYaw=dir===0?0:(dir===2?Math.PI:(dir===1?-Math.PI/2:Math.PI/2));
      const initOpen=!!(d.solvedR&&d.solvedR[rid]);
      doors.push({rid,bx,by,hx,hz,baseYaw,mesh:leafMesh,openAmt:initOpen?-1.25:0});
      // Seal full recessed alcove (0.18..0.55) with real 3D PBR side walls, terracotta/stone floor,
      // vault ceiling, and L22 door_open_threshold flush at alc=0.55 using Z_TINT[z] (zero brown void).
      const alc=0.85,flT=[zt[0]*0.72,zt[1]*0.72,zt[2]*0.72];
      if(dir===0){
        const az0=by+rec,az1=by+alc;
        b.box(bx,0,az0,bx+0.12,WALL_H,az1,20,zt);
        b.box(bx+0.88,0,az0,bx+1,WALL_H,az1,20,zt);
        b.box(bx,0.86,az0,bx+1,WALL_H,az1,10+z-1,zt);
        b.quad([bx+0.12,0,az1],[bx+0.88,0,az1],[bx+0.88,0,az0],[bx+0.12,0,az0],[0,1,0],[1,0,0],0,0,1,1,5+z-1,flT);
        b.quad([bx+0.88,0,az1],[bx+0.12,0,az1],[bx+0.12,0.86,az1],[bx+0.88,0.86,az1],[0,0,-1],[-1,0,0],0,1,1,0,22,zt);
      }else if(dir===2){
        const az0=by+1-alc,az1=by+1-rec;
        b.box(bx,0,az0,bx+0.12,WALL_H,az1,20,zt);
        b.box(bx+0.88,0,az0,bx+1,WALL_H,az1,20,zt);
        b.box(bx,0.86,az0,bx+1,WALL_H,az1,10+z-1,zt);
        b.quad([bx+0.12,0,az1],[bx+0.88,0,az1],[bx+0.88,0,az0],[bx+0.12,0,az0],[0,1,0],[1,0,0],0,0,1,1,5+z-1,flT);
        b.quad([bx+0.12,0,az0],[bx+0.88,0,az0],[bx+0.88,0.86,az0],[bx+0.12,0.86,az0],[0,0,1],[1,0,0],0,1,1,0,22,zt);
      }else if(dir===3){
        const ax0=bx+rec,ax1=bx+alc;
        b.box(ax0,0,by,ax1,WALL_H,by+0.12,20,zt);
        b.box(ax0,0,by+0.88,ax1,WALL_H,by+1,20,zt);
        b.box(ax0,0.86,by,ax1,WALL_H,by+1,10+z-1,zt);
        b.quad([ax0,0,by+0.88],[ax1,0,by+0.88],[ax1,0,by+0.12],[ax0,0,by+0.12],[0,1,0],[1,0,0],0,0,1,1,5+z-1,flT);
        b.quad([ax1,0,by+0.88],[ax1,0,by+0.12],[ax1,0.86,by+0.12],[ax1,0.86,by+0.88],[-1,0,0],[0,0,1],0,1,1,0,22,zt);
      }else{
        const ax0=bx+1-alc,ax1=bx+1-rec;
        b.box(ax0,0,by,ax1,WALL_H,by+0.12,20,zt);
        b.box(ax0,0,by+0.88,ax1,WALL_H,by+1,20,zt);
        b.box(ax0,0.86,by,ax1,WALL_H,by+1,10+z-1,zt);
        b.quad([ax0,0,by+0.88],[ax1,0,by+0.88],[ax1,0,by+0.12],[ax0,0,by+0.12],[0,1,0],[1,0,0],0,0,1,1,5+z-1,flT);
        b.quad([ax0,0,by+0.12],[ax0,0,by+0.88],[ax0,0.86,by+0.88],[ax0,0.86,by+0.12],[1,0,0],[0,0,-1],0,1,1,0,22,zt);
      }
    }
  }

  // 3. Campsites (42): 3D stone fire-ring hearth + ember bed + 3D wooden Safe signpost + flame quads + warm local light
  const flameV=[],flameIdx=[];
  worldLights=[];
  for(let i=0;i<M.camps.length;i++){
    const c=M.camps[i],bx=2*c[0]+1,by=2*c[1]+1,z=bzone[by*G+bx]||1,b=getB(bx,by);
    const cx=bx+0.5,cz=by+0.5;
    // Octagonal stone fire-ring (8 chiseled hearth stones)
    for(let k=0;k<8;k++){
      const ang=k*Math.PI/4,sx=cx+Math.cos(ang)*0.20,sz=cz+Math.sin(ang)*0.20;
      b.box(sx-0.055,0,sz-0.055,sx+0.055,0.09,sz+0.055,20,[0.92,0.84,0.76]);
    }
    // Glowing ember bed (uses Zone 4 lava/ember high-emissive layer with warm tint)
    b.box(cx-0.14,0.01,cz-0.14,cx+0.14,0.055,cz+0.14,3,[1.4,0.7,0.3]);
    // WO-SA-CAMP-SIGN-ORIENT: approach-aware 3D wooden Safe signpost + wrought-iron camp lantern.
    // Open corridor sides of this camp block (same isOpen rule as the walls: solid/door/arch excluded).
    const oN=isOpen(bx,by-1),oS=isOpen(bx,by+1),oE=isOpen(bx+1,by),oW=isOpen(bx-1,by);
    const axZ=oN||oS, axX=oE||oW; // axes the sign boards must face (broad face square to the approach)
    // Stand the post in a back corner: prefer a corner whose two touching sides are both walls, so the
    // post, boards and lantern never sit in a corridor mouth or on the corridor centre line.
    const corners=[[1,1],[1,-1],[-1,1],[-1,-1]]; // [sx,sz]; sz -1 = north
    let best=corners[0],bestScore=-1;
    for(const c of corners){
      const sideX=c[0]>0?!oE:!oW, sideZ=c[1]>0?!oS:!oN;
      const score=(sideX?1:0)+(sideZ?1:0);
      if(score>bestScore){bestScore=score;best=c;}
    }
    const sx=best[0],sz=best[1];
    const px=cx+sx*0.31,pz=cz+sz*0.31; // 0.19 from the cell edge: clear of plinths/pilasters (<=0.075)
    const WOOD=21,POST_T=[1,0.95,0.88],BOARD_T=[1.12,1.02,0.9],RIM_T=[0.9,0.8,0.68],IRON=[0.30,0.29,0.28],GLASS=[1.0,0.72,-1.0];
    // Post + iron foot collar
    b.box(px-0.035,0,pz-0.035,px+0.035,0.74,pz+0.035,WOOD,POST_T);
    b.box(px-0.048,0,pz-0.048,px+0.048,0.05,pz+0.048,WOOD,IRON);
    b.box(px-0.045,0.725,pz-0.045,px+0.045,0.765,pz+0.045,WOOD,IRON); // iron cap
    // Boards run from the post inward toward the hearth (never toward a wall). Each board is a box, so
    // both broad faces are real faces: opposite approaches (double-sided) both see a sign face.
    const boards=[];
    if(axZ||!axX)boards.push("Z"); // faces +/-Z: seen by players approaching from N or S
    if(axX)boards.push("X");      // faces +/-X: seen by players approaching from E or W
    const two=boards.length===2;
    let lowY=0.50;
    boards.forEach((ax,bi)=>{
      const yT=two?(bi===0?0.70:0.52):0.64, yB=yT-0.13; lowY=Math.min(lowY,yB);
      if(ax==="Z"){
        const e0=px-sx*0.27,e1=px+sx*0.045,x0=Math.min(e0,e1),x1=Math.max(e0,e1);
        b.box(x0,yB,pz-0.016,x1,yT,pz+0.016,WOOD,BOARD_T);
        // darker timber rim strips top + bottom so the plank reads as a framed signboard on both faces
        b.box(x0,yT-0.018,pz-0.020,x1,yT,pz+0.020,WOOD,RIM_T);
        b.box(x0,yB,pz-0.020,x1,yB+0.018,pz+0.020,WOOD,RIM_T);
        // iron bracket straps where the board meets the post
        b.box(px-0.012,yB+0.02,pz-0.022,px+0.012,yT-0.02,pz+0.022,WOOD,IRON);
      }else{
        const e0=pz-sz*0.27,e1=pz+sz*0.045,z0=Math.min(e0,e1),z1=Math.max(e0,e1);
        b.box(px-0.016,yB,z0,px+0.016,yT,z1,WOOD,BOARD_T);
        b.box(px-0.020,yT-0.018,z0,px+0.020,yT,z1,WOOD,RIM_T);
        b.box(px-0.020,yB,z0,px+0.020,yB+0.018,z1,WOOD,RIM_T);
        b.box(px-0.022,yB+0.02,pz-0.012,px+0.022,yT-0.02,pz+0.012,WOOD,IRON);
      }
    });
    // Wrought-iron camp lantern hanging from the inner tip of the lowest board.
    // GLASS tint.b < 0 is the lantern-glass marker handled in FS_PBR (warm self-lit amber core);
    // layer stays timber (21) so no door texture (layer 15 = door_z1) is ever sampled.
    const la=boards[0];
    const lx=la==="Z"?px-sx*0.21:px, lz=la==="Z"?pz:pz-sz*0.21;
    const hookTop=lowY, capTop=lowY-0.075;
    b.box(lx-0.007,capTop+0.018,lz-0.007,lx+0.007,hookTop,lz+0.007,WOOD,IRON);        // hanging link
    b.box(lx-0.020,capTop+0.012,lz-0.020,lx+0.020,capTop+0.024,lz+0.020,WOOD,IRON);  // cap crown
    b.box(lx-0.040,capTop-0.012,lz-0.040,lx+0.040,capTop+0.012,lz+0.040,WOOD,IRON);  // pitched cap
    b.box(lx-0.030,capTop-0.088,lz-0.030,lx+0.030,capTop-0.012,lz+0.030,WOOD,GLASS); // glowing glass core
    for(const c of [[-1,-1],[1,-1],[-1,1],[1,1]]){ // four iron corner bars around the glass
      const qx=lx+c[0]*0.030,qz=lz+c[1]*0.030;
      b.box(qx-0.006,capTop-0.090,qz-0.006,qx+0.006,capTop-0.010,qz+0.006,WOOD,IRON);
    }
    b.box(lx-0.038,capTop-0.104,lz-0.038,lx+0.038,capTop-0.088,lz+0.038,WOOD,IRON);  // base
    b.box(lx-0.008,capTop-0.122,lz-0.008,lx+0.008,capTop-0.104,lz+0.008,WOOD,IRON);  // bottom finial

    // Two crossed animated campfire flame quads
    const base=flameV.length/6,ph=i*1.73;
    const addF=(x0,z0,x1,z1)=>{
      const fb=flameV.length/6;
      flameV.push(x0,0.04,z0,0,0,ph, x1,0.04,z1,1,0,ph, x1,0.38,z1,1,1,ph, x0,0.38,z0,0,1,ph);
      flameIdx.push(fb,fb+1,fb+2,fb,fb+2,fb+3);
    };
    addF(cx-0.15,cz,cx+0.15,cz);
    addF(cx,cz-0.15,cx,cz+0.15);
    worldLights.push({x:cx,y:0.28,z:cz,r:1.0,g:0.56,b:0.20,i:1.75,kind:"camp",phase:ph});
  }
  if(flameIdx.length){
    const vao=gl.createVertexArray(),vbo=gl.createBuffer(),ibo=gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(flameV),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(flameIdx),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);
    gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,12);
    gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,24,20);
    gl.bindVertexArray(null);
    flameMesh={vao,vbo,ibo,count:flameIdx.length,tris:(flameIdx.length/3)|0};
  }

  // 4. Recessed 3D Pub / Tavern Archways (4 zone seams) + warm lantern sconce lights
  archQuads=[];
  const signB=makeBuilder();
  for(let k=0;k<SEAMS.length;k++){
    const sm=SEAMS[k],bx=sm.bx,by=sm.by,z=sm.prev.zone||1,zt=Z_TINT[z],b=getB(bx,by);
    const ns=isOpen(bx,by-1)||isOpen(bx,by+1);
    const rec=0.18;
    // Deep carved stone portal jambs + multi-block voussoir arch on BOTH faces of seam block
    if(ns){
      for(const side of [0,1]){
        const zf=side===0?by:by+1,zi=side===0?by+rec:by+1-rec;
        const z0=Math.min(zf,zi),z1=Math.max(zf,zi);
        b.box(bx,0,z0,bx+0.13,WALL_H,z1,21,[1,1,1]);
        b.box(bx+0.87,0,z0,bx+1,WALL_H,z1,21,[1,1,1]);
        // Voussoir arch stones across top
        b.box(bx+0.08,0.84,z0,bx+0.34,WALL_H,z1,21,[1,1,1]);
        b.box(bx+0.34,0.88,z0,bx+0.66,WALL_H,z1,21,[1,1,1]);
        b.box(bx+0.66,0.84,z0,bx+0.92,WALL_H,z1,21,[1,1,1]);
        // Warm glowing sconce lanterns flanking portal
        b.box(bx+0.04,0.56,zf+(side===0?-0.05:0.01),bx+0.11,0.68,zf+(side===0?-0.01:0.05),15,[1.4,1.1,0.55]);
        b.box(bx+0.89,0.56,zf+(side===0?-0.05:0.01),bx+0.96,0.68,zf+(side===0?-0.01:0.05),15,[1.4,1.1,0.55]);
        worldLights.push({x:bx+0.5,y:0.65,z:zf+(side===0?-0.35:0.35),r:1.0,g:0.80,b:0.42,i:1.25,kind:"arch",phase:k*2.1+side});
        // Seal tavern threshold floor flush inside L21 portal recess (zero bottom seam)
        b.quad([bx+0.12,0,z1],[bx+0.88,0,z1],[bx+0.88,0,z0],[bx+0.12,0,z0],[0,1,0],[1,0,0],0,0,1,1,5+z-1,[zt[0]*0.75,zt[1]*0.75,zt[2]*0.75]);
        // Recessed 512x512 PBR-matched tavern archway interior quad flush with L21 returns
        const qv=side===0
          ? new Float32Array([bx+0.125,0,zi,0,1, bx+0.875,0,zi,1,1, bx+0.875,0.89,zi,1,0, bx+0.125,0.89,zi,0,0])
          : new Float32Array([bx+0.875,0,zi,0,1, bx+0.125,0,zi,1,1, bx+0.125,0.89,zi,1,0, bx+0.875,0.89,zi,0,0]);
        const vao=gl.createVertexArray(),vbo=gl.createBuffer();
        gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,qv,gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);
        gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
        gl.bindVertexArray(null);
        archQuads.push({bx,by,vao,vbo});
        // Hanging tavern sign: alpha quad just in front of the portal face, upper-left of the arch head,
        // kept clear of the sconce lanterns (x bx+0.04..0.11 / 0.89..0.96) and inside the frame.
        {
          const zo=side===0?zf-0.012:zf+0.012;
          const a0=bx+0.13,a1=bx+0.53,yT=0.985,yB=0.585; // u=0 (image left) must land on viewer-left: side 0 is seen looking +Z (S) so viewer-left = +X = a1; side 1 is seen looking -Z (N) so viewer-left = -X = a0 (D1 fix, verified on screen)
          if(side===0)signB.quad([a1,yB,zo],[a0,yB,zo],[a0,yT,zo],[a1,yT,zo],[0,0,-1],[1,0,0],0,1,1,0,0,[1,1,1]);
          else signB.quad([a0,yB,zo],[a1,yB,zo],[a1,yT,zo],[a0,yT,zo],[0,0,1],[1,0,0],0,1,1,0,0,[1,1,1]);
        }
      }
    }else{
      for(const side of [0,1]){
        const xf=side===0?bx:bx+1,xi=side===0?bx+rec:bx+1-rec;
        const x0=Math.min(xf,xi),x1=Math.max(xf,xi);
        b.box(x0,0,by,x1,WALL_H,by+0.13,21,[1,1,1]);
        b.box(x0,0,by+0.87,x1,WALL_H,by+1,21,[1,1,1]);
        b.box(x0,0.84,by+0.08,x1,WALL_H,by+0.34,21,[1,1,1]);
        b.box(x0,0.88,by+0.34,x1,WALL_H,by+0.66,21,[1,1,1]);
        b.box(x0,0.84,by+0.66,x1,WALL_H,by+0.92,21,[1,1,1]);
        b.box(xf+(side===0?-0.05:0.01),0.56,by+0.04,xf+(side===0?-0.01:0.05),0.68,by+0.11,15,[1.4,1.1,0.55]);
        b.box(xf+(side===0?-0.05:0.01),0.56,by+0.89,xf+(side===0?-0.01:0.05),0.68,by+0.96,15,[1.4,1.1,0.55]);
        worldLights.push({x:xf+(side===0?-0.35:0.35),y:0.65,z:by+0.5,r:1.0,g:0.80,b:0.42,i:1.25,kind:"arch",phase:k*2.1+side});
        b.quad([x0,0,by+0.88],[x1,0,by+0.88],[x1,0,by+0.12],[x0,0,by+0.12],[0,1,0],[1,0,0],0,0,1,1,5+z-1,[zt[0]*0.75,zt[1]*0.75,zt[2]*0.75]);
        const qv=side===0
          ? new Float32Array([xi,0,by+0.875,0,1, xi,0,by+0.125,1,1, xi,0.89,by+0.125,1,0, xi,0.89,by+0.875,0,0])
          : new Float32Array([xi,0,by+0.125,0,1, xi,0,by+0.875,1,1, xi,0.89,by+0.875,1,0, xi,0.89,by+0.125,0,0]);
        const vao=gl.createVertexArray(),vbo=gl.createBuffer();
        gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,qv,gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);
        gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
        gl.bindVertexArray(null);
        archQuads.push({bx,by,vao,vbo});
        {
          const xo=side===0?xf-0.012:xf+0.012;
          const a0=by+0.13,a1=by+0.53,yT=0.985,yB=0.585; // side 0 looks +X (viewer left = -Z = a0); side 1 looks -X (viewer left = +Z = a1)
          if(side===0)signB.quad([xo,yB,a0],[xo,yB,a1],[xo,yT,a1],[xo,yT,a0],[-1,0,0],[1,0,0],0,1,1,0,0,[1,1,1]);
          else signB.quad([xo,yB,a1],[xo,yB,a0],[xo,yT,a0],[xo,yT,a1],[1,0,0],[1,0,0],0,1,1,0,0,[1,1,1]);
        }
      }
    }
  }
  signMesh=uploadMesh(gl,signB);

  // 5. Corridor wall torches (layer 25 torch_bracket) + warm light pools: every T-junction, seeded ~1/3.5 of corners; none on straights, dead ends, 4-way, camps, doorways
  const campSet=new Set();
  for(let i=0;i<M.camps.length;i++)campSet.add((2*M.camps[i][0]+1)+","+(2*M.camps[i][1]+1));
  const tNb=[[0,-1],[0,1],[-1,0],[1,0]];
  for(let by=1;by<G-1;by++){
    for(let bx=1;bx<G-1;bx++){
      if(!isOpen(bx,by)||campSet.has(bx+","+by))continue;
      let openN=0,nearSpecial=false;
      const wallFaces=[];
      for(let fi=0;fi<4;fi++){
        const nx=bx+tNb[fi][0],ny=by+tNb[fi][1],ni=ny*G+nx;
        if(isOpen(nx,ny))openN++;
        else if(doorRoom[ni]>=0||archB[ni]>=0)nearSpecial=true;
        else if(solid[ni]===1)wallFaces.push(fi);
      }
      if(nearSpecial||!wallFaces.length)continue;
      const oN=isOpen(bx,by-1),oS=isOpen(bx,by+1),oW=isOpen(bx-1,by),oE=isOpen(bx+1,by);
      let kind=null;
      if(openN===3)kind="tee";
      else if(openN===2&&!((oN&&oS)||(oW&&oE))){if(cellHash(bx,by,37)<0.2857)kind="corner";}
      if(!kind)continue;
      const cx=bx+0.5,cz=by+0.5;
      const fi=wallFaces[Math.floor(cellHash(bx,by,41)*wallFaces.length)];
      const b=getB(bx,by),off=0.025,hw=0.21,y0=0.42,y1=0.84;
      let lx=cx,lz=cz;
      if(fi===0){ // north wall z=by, normal +Z
        b.quad([cx-hw,y0,by+off],[cx+hw,y0,by+off],[cx+hw,y1,by+off],[cx-hw,y1,by+off],[0,0,1],[1,0,0],0,1,1,0,25,[1,1,1]);
        lz=by+0.20;
      }else if(fi===1){ // south wall z=by+1, normal -Z
        b.quad([cx+hw,y0,by+1-off],[cx-hw,y0,by+1-off],[cx-hw,y1,by+1-off],[cx+hw,y1,by+1-off],[0,0,-1],[-1,0,0],0,1,1,0,25,[1,1,1]);
        lz=by+0.80;
      }else if(fi===2){ // west wall x=bx, normal +X
        b.quad([bx+off,y0,cz+hw],[bx+off,y0,cz-hw],[bx+off,y1,cz-hw],[bx+off,y1,cz+hw],[1,0,0],[0,0,-1],0,1,1,0,25,[1,1,1]);
        lx=bx+0.20;
      }else{ // east wall x=bx+1, normal -X
        b.quad([bx+1-off,y0,cz-hw],[bx+1-off,y0,cz+hw],[bx+1-off,y1,cz+hw],[bx+1-off,y1,cz-hw],[-1,0,0],[0,0,1],0,1,1,0,25,[1,1,1]);
        lx=bx+0.80;
      }
      worldLights.push({x:lx,y:0.72,z:lz,r:1.0,g:0.72,b:0.34,i:0.90,kind:"torch",at:kind,phase:cellHash(bx,by,53)*6.283});
    }
  }

  // Upload non-empty chunks
  chunks=[];
  for(const g of grid){
    const mesh=uploadMesh(gl,g.b);
    if(mesh)chunks.push({cx:g.cx,cy:g.cy,mesh});
  }

  // Build drifting dust motes buffer
  const ms=new Float32Array(moteCount*3);
  for(let i=0;i<moteCount*3;i++)ms[i]=Math.random();
  moteVao=gl.createVertexArray();moteVbo=gl.createBuffer();
  gl.bindVertexArray(moteVao);
  gl.bindBuffer(gl.ARRAY_BUFFER,moteVbo);gl.bufferData(gl.ARRAY_BUFFER,ms,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);
  gl.bindVertexArray(null);
}

let uPbr={},uArch={},uFlame={},uMote={},uSign={};

function paintedStatus(){
  const st=root.SOTA_PBR&&root.SOTA_PBR.paintedStatus?root.SOTA_PBR.paintedStatus:{state:"unavailable",uploaded:[],failed:[]};
  return {state:st.state,expected:st.expected,uploaded:st.uploaded.slice(),failed:st.failed.slice(),sign:!!texSign,size:bootInfo.size,layers:bootInfo.layers,bootMs:bootInfo.bootMs};
}
function exposeStatus(){
  // Verification hook: window.SOTA_GL.paintedStatus() and (once game.js has created it) window.SOTA.mazePbr
  const attach=()=>{if(root.SOTA&&!root.SOTA.mazePbr){try{root.SOTA.mazePbr=paintedStatus;}catch(e){}}return !!(root.SOTA&&root.SOTA.mazePbr);};
  if(!attach()){let n=0;const iv=setInterval(()=>{if(attach()||++n>200)clearInterval(iv);},50);}
}

function init(canvas,data){
  if(!canvas||!root.SOTA_PBR)return false;
  try{
    gl=canvas.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});
  }catch(e){gl=null;}
  if(!gl)return false;
  cv=canvas;ctxData=data;
  progPbr=link(gl,VS_PBR,FS_PBR);
  progArch=link(gl,VS_ARCH,FS_ARCH);
  progFlame=link(gl,VS_FLAME,FS_FLAME);
  progMote=link(gl,VS_MOTE,FS_MOTE);
  progSign=link(gl,VS_SIGN,FS_SIGN);
  if(!progPbr||!progArch||!progFlame||!progMote){gl=null;return false;}

  for(const k of ["uViewProj","uModel","uAlbedo","uNormal","uRma","uCamPos","uTorchPos","uTorchCol","uTorchInt","uFogCol","uFogDensity","uAmb","uGlowMul","uTime","uLightCount","uLightPos","uLightCol"])
    uPbr[k]=gl.getUniformLocation(progPbr,k);
  for(const k of ["uViewProj","uArchTex","uCamPos","uTorchPos","uTorchCol","uTorchInt","uFogCol","uFogDensity","uAmb","uTime"])
    uArch[k]=gl.getUniformLocation(progArch,k);
  for(const k of ["uViewProj","uTime","uCamPos","uFogCol","uFogDensity"])
    uFlame[k]=gl.getUniformLocation(progFlame,k);
  if(progSign)for(const k of ["uViewProj","uSignTex","uCamPos","uTorchPos","uTorchCol","uTorchInt","uFogCol","uFogDensity","uAmb"])
    uSign[k]=gl.getUniformLocation(progSign,k);
  for(const k of ["uViewProj","uCamPos","uTime","uDpr","uMoteCol"])
    uMote[k]=gl.getUniformLocation(progMote,k);

  const pbr=root.SOTA_PBR.buildBoot?root.SOTA_PBR.buildBoot():root.SOTA_PBR.build();
  bootInfo={size:pbr.size,layers:pbr.layers,bootMs:pbr.buildMs||0};
  const aniso=gl.getExtension("EXT_texture_filter_anisotropic");
  texAlb=makeTexArray(gl,pbr.albedo,pbr.size,pbr.layers,aniso);
  texNorm=makeTexArray(gl,pbr.normal,pbr.size,pbr.layers,aniso);
  texRma=makeTexArray(gl,pbr.rma,pbr.size,pbr.layers,aniso);

  buildWorld(data);
  resize();
  active=true;
  // Async painted WebP upload (procedural boot layers already on GPU; first frame never waits)
  if(root.SOTA_PBR.loadPainted){
    const start=()=>{paintedReady=root.SOTA_PBR.loadPainted(gl,{albedo:texAlb,normal:texNorm,rma:texRma,setSign:t=>{texSign=t;}});};
    if(typeof requestAnimationFrame==="function")requestAnimationFrame(()=>setTimeout(start,0));else setTimeout(start,0);
  }
  exposeStatus();
  return true;
}

function resize(){
  if(!gl||!cv)return;
  dpr=Math.min(root.devicePixelRatio||1,2.0);
  const w=Math.max(160,Math.round((root.innerWidth||cv.clientWidth||360)*dpr));
  const h=Math.max(160,Math.round((root.innerHeight||cv.clientHeight||640)*dpr));
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  gl.viewport(0,0,cv.width,cv.height);
}

function doorModel(dr,openAng){
  const a=dr.baseYaw+openAng,c=Math.cos(a),s=Math.sin(a);
  return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, dr.hx,0,dr.hz,1]);
}

function render(tMs,vis,zone,flick,fogNow,za){
  if(!active||!gl)return false;
  resize();
  const W=cv.width,H=cv.height,asp=W/H,t=tMs*0.001;
  const px=2*vis.x+1.5,pz=2*vis.y+1.5;
  const a=vis.a-Math.PI/2,dx=Math.cos(a),dz=Math.sin(a);
  const rx=-dz,rz=dx;

  // Match game.js perspective plane for crisp picking alignment
  const plane=Math.min(0.8,Math.max(0.55,0.5*W/H));
  const fovY=2*Math.atan(plane/asp);
  const proj=mat4Persp(fovY,asp,0.06,28.0);
  const view=mat4Look(px,EYE_H,pz,px+dx,EYE_H,pz+dz);
  const vp=mat4Mul(proj,view);

  const fr=fogNow[0]/255,fg=fogNow[1]/255,fb=fogNow[2]/255;
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
  gl.clearColor(fr,fg,fb,1);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);

  // Pick up to 4 nearest world point lights within 14 blocks
  const near=[];
  for(let i=0;i<worldLights.length;i++){
    const L=worldLights[i],d2=(L.x-px)*(L.x-px)+(L.z-pz)*(L.z-pz);
    if(d2<196)near.push([d2,L]);
  }
  near.sort((p,q)=>p[0]-q[0]);
  const lc=Math.min(4,near.length);
  const lp=new Float32Array(16),lcol=new Float32Array(16);
  for(let i=0;i<lc;i++){
    const L=near[i][1];
    const fl=L.kind==="camp"?(0.86+0.14*Math.sin(t*9.2+L.phase)+0.06*Math.sin(t*17.1+L.phase)):(L.kind==="torch"?(0.90+0.08*Math.sin(t*7.8+L.phase)+0.04*Math.sin(t*14.3+L.phase)):(0.95+0.05*Math.sin(t*3.7+L.phase)));
    lp[i*4]=L.x;lp[i*4+1]=L.y;lp[i*4+2]=L.z;lp[i*4+3]=8.0;
    lcol[i*4]=L.r;lcol[i*4+1]=L.g;lcol[i*4+2]=L.b;lcol[i*4+3]=L.i*fl;
  }

  // Player torch offset slightly right/down/forward for natural grazing normal relief
  const tx=px+rx*0.12+dx*0.18,ty=EYE_H-0.06,tz=pz+rz*0.12+dz*0.18;
  const tn=za.tint;

  let drawCalls=0,triangles=0,visChunks=0;

  // Pass 1: Chunked PBR corridors + pilasters + vaults + hearths + signposts + arch stone frames
  gl.useProgram(progPbr);
  gl.uniformMatrix4fv(uPbr.uViewProj,false,vp);
  gl.uniformMatrix4fv(uPbr.uModel,false,ID4);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,texAlb);gl.uniform1i(uPbr.uAlbedo,0);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,texNorm);gl.uniform1i(uPbr.uNormal,1);
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D_ARRAY,texRma);gl.uniform1i(uPbr.uRma,2);
  gl.uniform3f(uPbr.uCamPos,px,EYE_H,pz);
  gl.uniform3f(uPbr.uTorchPos,tx,ty,tz);
  gl.uniform3f(uPbr.uTorchCol,tn[0]*1.00,tn[1]*0.95,tn[2]*0.88);
  gl.uniform1f(uPbr.uTorchInt,flick*1.85);
  gl.uniform3f(uPbr.uFogCol,fr,fg,fb);
  gl.uniform1f(uPbr.uFogDensity,za.fd);
  gl.uniform1f(uPbr.uAmb,za.amb);
  gl.uniform1f(uPbr.uGlowMul,za.glow);
  gl.uniform1f(uPbr.uTime,t);
  gl.uniform1i(uPbr.uLightCount,lc);
  gl.uniform4fv(uPbr.uLightPos,lp);
  gl.uniform4fv(uPbr.uLightCol,lcol);

  const pcx=(px/CHUNK)|0,pcy=(pz/CHUNK)|0;
  for(let i=0;i<chunks.length;i++){
    const ch=chunks[i];
    if(Math.abs(ch.cx-pcx)>1||Math.abs(ch.cy-pcy)>1)continue;
    gl.bindVertexArray(ch.mesh.vao);
    gl.drawElements(gl.TRIANGLES,ch.mesh.count,ch.mesh.type,0);
    drawCalls++;triangles+=ch.mesh.tris;visChunks++;
  }

  // Pass 2: Nearby dynamic 3D doors (smoothly swing open when solved!)
  for(let i=0;i<doors.length;i++){
    const dr=doors[i];
    if(Math.abs(dr.bx+0.5-px)>16||Math.abs(dr.by+0.5-pz)>16)continue;
    const isOpen=!!(ctxData.solvedR&&ctxData.solvedR[dr.rid]);
    const targetAng=isOpen?-1.25:0;
    if(dr.openAmt==null)dr.openAmt=targetAng;
    else if(Math.abs(dr.openAmt-targetAng)>0.005)dr.openAmt+=(targetAng-dr.openAmt)*0.18;
    else dr.openAmt=targetAng;
    gl.uniformMatrix4fv(uPbr.uModel,false,doorModel(dr,dr.openAmt));
    gl.bindVertexArray(dr.mesh.vao);
    gl.drawElements(gl.TRIANGLES,dr.mesh.count,dr.mesh.type,0);
    drawCalls++;triangles+=dr.mesh.tris;
  }

  // Pass 3: Recessed Tavern Archway Art Quads (uses real art6/seam/archway-tavern-128.png)
  uploadArchTex(zone);
  if(texArch&&archQuads.length){
    gl.useProgram(progArch);
    gl.disable(gl.CULL_FACE);
    gl.uniformMatrix4fv(uArch.uViewProj,false,vp);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texArch);gl.uniform1i(uArch.uArchTex,0);
    gl.uniform3f(uArch.uCamPos,px,EYE_H,pz);
    gl.uniform3f(uArch.uTorchPos,tx,ty,tz);
    gl.uniform3f(uArch.uTorchCol,tn[0]*1.08,tn[1]*0.96,tn[2]*0.82);
    gl.uniform1f(uArch.uTorchInt,flick*2.25);
    gl.uniform3f(uArch.uFogCol,fr,fg,fb);
    gl.uniform1f(uArch.uFogDensity,za.fd);
    gl.uniform1f(uArch.uAmb,za.amb);
    gl.uniform1f(uArch.uTime,t);
    for(let i=0;i<archQuads.length;i++){
      const aq=archQuads[i];
      if(Math.abs(aq.bx+0.5-px)>18||Math.abs(aq.by+0.5-pz)>18)continue;
      gl.bindVertexArray(aq.vao);
      gl.drawArrays(gl.TRIANGLE_FAN,0,4);
      drawCalls++;triangles+=2;
    }
  }

  // Pass 3b: Tavern hanging-sign emblem (1 batched draw call, alpha blended, depth-tested, no depth write)
  if(texSign&&signMesh&&progSign){
    gl.useProgram(progSign);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.uniformMatrix4fv(uSign.uViewProj,false,vp);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texSign);gl.uniform1i(uSign.uSignTex,0);
    gl.uniform3f(uSign.uCamPos,px,EYE_H,pz);
    gl.uniform3f(uSign.uTorchPos,tx,ty,tz);
    gl.uniform3f(uSign.uTorchCol,tn[0],tn[1],tn[2]);
    gl.uniform1f(uSign.uTorchInt,flick*2.25);
    gl.uniform3f(uSign.uFogCol,fr,fg,fb);
    gl.uniform1f(uSign.uFogDensity,za.fd);
    gl.uniform1f(uSign.uAmb,za.amb);
    gl.bindVertexArray(signMesh.vao);
    gl.drawElements(gl.TRIANGLES,signMesh.count,signMesh.type,0);
    drawCalls++;triangles+=signMesh.tris;
    gl.depthMask(true);gl.disable(gl.BLEND);
  }

  // Pass 4: Animated Campfire Flames (1 batched draw call)
  if(flameMesh){
    gl.useProgram(progFlame);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    gl.depthMask(false);
    gl.uniformMatrix4fv(uFlame.uViewProj,false,vp);
    gl.uniform1f(uFlame.uTime,t);
    gl.uniform3f(uFlame.uCamPos,px,EYE_H,pz);
    gl.uniform3f(uFlame.uFogCol,fr,fg,fb);
    gl.uniform1f(uFlame.uFogDensity,za.fd);
    gl.bindVertexArray(flameMesh.vao);
    gl.drawElements(gl.TRIANGLES,flameMesh.count,gl.UNSIGNED_SHORT,0);
    drawCalls++;triangles+=flameMesh.tris;
  }

  // Pass 5: Drifting Torchlight Dust Motes (1 draw call)
  if(moteVao){
    gl.useProgram(progMote);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    gl.depthMask(false);
    const mc=Z_MOTE[zone]||Z_MOTE[1];
    gl.uniformMatrix4fv(uMote.uViewProj,false,vp);
    gl.uniform3f(uMote.uCamPos,px,EYE_H,pz);
    gl.uniform1f(uMote.uTime,t);
    gl.uniform1f(uMote.uDpr,dpr);
    gl.uniform3f(uMote.uMoteCol,mc[0],mc[1],mc[2]);
    gl.bindVertexArray(moteVao);
    gl.drawArrays(gl.POINTS,0,moteCount);
    drawCalls++;
  }

  gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null);
  lastStats={active:true,drawCalls,triangles,visibleChunks:visChunks,width:W,height:H,dpr,lightsActive:lc};
  return true;
}

function dispose(){
  if(!gl)return;
  chunks.forEach(c=>{gl.deleteVertexArray(c.mesh.vao);gl.deleteBuffer(c.mesh.vbo);gl.deleteBuffer(c.mesh.ibo);});
  doors.forEach(d=>{if(d.mesh){gl.deleteVertexArray(d.mesh.vao);gl.deleteBuffer(d.mesh.vbo);gl.deleteBuffer(d.mesh.ibo);}});
  archQuads.forEach(a=>{gl.deleteVertexArray(a.vao);gl.deleteBuffer(a.vbo);});
  if(flameMesh){gl.deleteVertexArray(flameMesh.vao);gl.deleteBuffer(flameMesh.vbo);gl.deleteBuffer(flameMesh.ibo);}
  if(moteVao){gl.deleteVertexArray(moteVao);gl.deleteBuffer(moteVbo);}
  if(signMesh){gl.deleteVertexArray(signMesh.vao);gl.deleteBuffer(signMesh.vbo);gl.deleteBuffer(signMesh.ibo);signMesh=null;}
  [texAlb,texNorm,texRma,texArch,texSign].forEach(t=>t&&gl.deleteTexture(t));
  [progPbr,progArch,progFlame,progMote,progSign].forEach(p=>p&&gl.deleteProgram(p));
  chunks=[];doors=[];archQuads=[];active=false;gl=null;
}

root.SOTA_GL={init,render,resize,dispose,isActive:()=>active,stats:()=>Object.assign({},lastStats),paintedStatus,paintedReady:()=>paintedReady,torches:()=>worldLights.filter(l=>l.kind==="torch")};
})(typeof window!=="undefined"?window:globalThis);
