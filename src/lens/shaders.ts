import { buildRings, N_GLASS, SHADER_CONSTANTS as C } from './profile';

const f = (x: number) => { const s = x.toFixed(7); return s.includes('.') ? s : s + '.0'; };
const rings = buildRings();
export const RING_COUNT = rings.length;
/** Ring cross-sections, packed two vertices per vec4. */
export const ringA = rings.flatMap((r) => [...r.v[0], ...r.v[1]]);
export const ringB = rings.flatMap((r) => [...r.v[2], ...r.v[3]]);

const COMMON = /* glsl */ `
precision highp float;
#define PI 3.14159265
#define NR ${RING_COUNT}
#define ND ${C.DIOPTRIC + 1}
const float R2_EYE=${f(C.R2_EYE)}, R2_STEP=${f(C.R2_STEP)}, R_DIO=${f(C.R_DIOPTRIC_END)};
const float CATA_START=${f(C.CATA_START)}, CATA_STEP=${f(C.CATA_STEP)}, CATA_END=${f(C.CATA_END)};
const float TAN_HALF=${f(C.TAN_HALF)}, PANEL=${f(C.HALF * 2)};
const float ENV_A=${f(C.ENV_A)}, ENV_B=${f(C.ENV_B)};
uniform vec4 uRingA[NR];
uniform vec4 uRingB[NR];
uniform float uLamp;        // lamp brightness
uniform vec3 uLampColor;
uniform vec3 uZenith, uMid, uHorizon, uGlow, uSea, uRoom, uBar;
uniform float uSun;         // azimuth of the brightest part of the sky
uniform float uGlowPower;   // brightness of the band of light on the horizon
uniform float uGlowWidth;
uniform float uDisc;        // the sun itself, once it is up
uniform float uSunHeight;

/* Bright edges are averaged by the hardware before the picture is developed. Squeezing the light first,
   and undoing it afterwards, keeps those edges smooth. */
vec4 squeeze(vec3 c){ c=max(c,0.); return vec4(c/(1.+max(max(c.r,c.g),c.b)),1.); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }

/* What the glass can see from inside the lantern room: the sky at this hour, the sea,
   and the bars of the lantern windows. blur widens every edge, for metal and distance. */
vec3 sky(vec3 d, float blur){
  float h=d.y;
  float az=atan(d.x,d.z);
  float da=az-uSun; da=atan(sin(da),cos(da));
  float up=max(h,0.);
  vec3 c=mix(uHorizon,uMid,smoothstep(0.,.26+blur,up));
  c=mix(c,uZenith,smoothstep(.12,.85,up));
  float side=exp(-da*da/(uGlowWidth*(1.+blur*2.)));
  float band=exp(-pow(max(up-.005,0.)/(.085+blur*.35),1.25));
  c+=uGlow*uGlowPower*side*band;
  c+=uHorizon*.55*exp(-up/(.05+blur*.2))*(1.-.6*side);
  if(uDisc>0.){ vec3 s=vec3(sin(uSun)*cos(uSunHeight),sin(uSunHeight),cos(uSun)*cos(uSunHeight));
    float k=max(dot(d,s),0.); c+=uGlow*uDisc*(pow(k,900./(1.+blur*60.))*24./(1.+blur*20.)+pow(k,14.)*.5); }
  vec3 sea=uSea+uGlow*uGlowPower*.16*side*exp(h/(.16+blur*.3));
  c=mix(sea,c,smoothstep(-.006-blur*.3,.006+blur*.3,h));
  return c;
}
float gBars=1.; // the sky behind the lens may leave out the window bars, the glass always sees them
vec3 envi(vec3 d, float blur){
  float h=d.y;
  float az=atan(d.x,d.z);
  vec3 c=sky(d,blur);
  // Window bars, sixteen of them, with two cross bars. Then the roof and the gallery floor.
  float w=.017, e=.006+blur*.22;
  float u=abs(fract(az/(PI/8.)+.5)-.5)*(PI/8.)*max(sqrt(1.-h*h),.05);
  float bar=1.-smoothstep(w-e,w+e,u);
  float v=min(abs(h+.30),abs(h-.36));
  bar=max(bar,1.-smoothstep(w-e,w+e,v));
  c=mix(c,uBar,gBars*bar*.94/(1.+blur*5.));
  c=mix(c,uRoom,smoothstep(.66-blur*.4,.74+blur*.4,h));
  c=mix(c,uRoom*.55,smoothstep(-.50+blur*.4,-.60-blur*.4,h));
  return c;
}
float fres(float c, float n){ float r=(1.-n)/(1.+n); r*=r; return r+(1.-r)*pow(clamp(1.-c,0.,1.),5.); }
float hash(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
float noise(vec3 p){ vec3 i=floor(p), g=fract(p); g=g*g*(3.-2.*g);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),g.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),g.x),g.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),g.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),g.x),g.y),g.z); }
float slopeN(float r){ float s=r/sqrt(r*r+1.); float c=sqrt(1.-s*s/${f(N_GLASS ** 2)}); return s/(${f(N_GLASS)}*c-1.); }
/* Each ring was ground on its own, so its face is a touch rounder than the ideal curve. The light it
   gathers is strongest in its middle and falls off to its edges. */
float face(float r, int id){ float q=id==0?r*r/R2_EYE*.75:((r*r-R2_EYE)/R2_STEP-float(id-1))*2.-1.; return slopeN(r)+clamp(q,-1.,1.)*.078; }
/* The outer prisms have cushioned faces for the same reason. m is the flat face's direction, o a point on it. */
vec2 cushion(int id, vec2 o, vec2 m, float k){ vec2 c=(uRingA[id].xy+uRingA[id].zw+uRingB[id].xy)/3.; vec2 t=vec2(-m.y,m.x); return normalize(m+t*dot(o-c,t)*k); }
float envZ(float r){ return ENV_A*pow(max(0.,1.-pow(r/ENV_B,3.)),1./3.); }
`;

const VERT = /* glsl */ `
in vec2 tag;
centroid out vec3 vP; centroid out vec3 vN; out vec3 vQ; flat out float vRing; flat out float vFace; flat out float vTurn; flat out float vPanel; flat out vec3 vCam;
uniform float uAngle;
uniform vec3 uCam;
uniform mat4 uViewProj;
in float turn;
void main(){
  vP=position; vN=normal; vQ=position; vRing=tag.x; vFace=tag.y; vTurn=turn+uAngle; vPanel=floor(turn*1.2732+.5);
  float a=vTurn, c=cos(a), s=sin(a);
  vec3 w=vec3(c*position.x+s*position.z, position.y, -s*position.x+c*position.z);
  vec3 cam=uCam; // into the panel's own frame
  vec3 lc=vec3(c*cam.x-s*cam.z, cam.y, s*cam.x+c*cam.z);
  vCam=lc;
  gl_Position=uViewProj*vec4(w,1.);
}`;

export const glassVertex = VERT;

export const glassFragment = COMMON + /* glsl */ `
centroid in vec3 vP; centroid in vec3 vN; in vec3 vQ; flat in float vRing; flat in float vFace; flat in float vTurn; flat in vec3 vCam;
layout(location=0) out vec4 outColor;
uniform vec3 uAbsorb;
uniform float uDisperse;
flat in float vPanel;
#ifndef SAMPLES
#define SAMPLES 6
#endif

vec3 toWorld(vec3 d, float a){ float c=cos(a), s=sin(a); return vec3(c*d.x+s*d.z, d.y, -s*d.x+c*d.z); }

/* Ground side faces and putty between the rings: they scatter whatever light reaches them. */
vec3 ground(vec3 p, vec3 d, float turn){
  vec3 n=normalize(vec3(-p.xy/max(length(p.xy),1e-3),.35));
  vec3 a=sky(normalize(toWorld(n,turn)+vec3(0.,.15,0.)),.8);
  float lamp=uLamp*.018/(dot(p,p)+.1);
  return a*.16+uLampColor*lamp;
}

/* Follow a ray inside one ring until it leaves. Works in the ring's cross-section,
   which is a convex polygon, while keeping the sideways part of the ray. */
bool prism(int id, inout vec3 p, inout vec3 d, float n, inout float thr, inout float path, out bool matte){
  vec4 A=uRingA[id], B=uRingB[id];
  vec2 V[5]; V[0]=A.xy; V[1]=A.zw; V[2]=B.xy; V[3]=B.zw; V[4]=A.xy;
  matte=false;
  bool dio=id<ND;
  if(id==0&&d.z>.05){ vec3 h=p+d*(.03/d.z); float r=length(h.xy); vec3 N=normalize(vec3(face(r,0)*normalize(h.xy+1e-6),1.));
    vec3 q=refract(d,-N,n); path+=.03; p=h; if(dot(q,q)<.5) return false; thr*=1.-fres(dot(q,N),n); d=q; return true; }
  if(id==0){ // the bullseye is one solid disc: straight to its flat inner face
    if(d.z>-.05) return false;
    float t=(1.-p.z)/d.z; vec3 h=p+d*t;
    if(dot(h.xy,h.xy)>R2_EYE*1.02){ p=h; matte=true; return true; }
    vec3 q=refract(d,vec3(0.,0.,1.),n); path+=t; p=h;
    if(dot(q,q)<.5) return false;
    thr*=1.-fres(-d.z,n); d=q; return true;
  }
  for(int b=0;b<4;b++){
    float r=max(length(p.xy),1e-4); vec2 er=p.xy/r;
    vec2 d2=vec2(dot(d.xy,er),d.z), o=vec2(r,p.z);
    float best=1e6; int e=-1; vec2 m=vec2(0.);
    for(int i=0;i<4;i++){
      vec2 g=V[i+1]-V[i]; float l=length(g); if(l<1e-5) continue;
      vec2 k=vec2(g.y,-g.x)/l; float q=dot(k,d2); if(q<1e-4) continue;
      float t=dot(k,V[i]-o)/q; if(t<best){ best=max(t,0.); e=i; m=k; }
    }
    if(e<0) return false;
    p+=d*best; path+=best;
    r=max(length(p.xy),1e-4); er=p.xy/r;
    if(dio && (e==1||e==3) && id>0){ matte=true; return true; }
    if(dio){ if(e==2) m=normalize(vec2(face(r,id),1.)); } else m=cushion(id,vec2(r,p.z),m,1.1);
    vec3 N=vec3(m.x*er,m.y);
    vec3 q=refract(d,-N,n);
    if(dot(q,q)<.5){ d=reflect(d,N); continue; }
    float F=fres(dot(q,N),n);
    thr*=1.-F; d=q; return true;
  }
  return false;
}

vec3 metalFar(vec3 d){ return uBar*2.2+envi(-d,.7)*.10+uLampColor*uLamp*.012; }

/* The lamp is a paraffin burner's mantle: a small gauze sock that glows. You look through its thin wall,
   so it is bright at the rim, hottest a third of the way up, and it darkens to amber at the collar and crown. */
vec3 lampLight(vec3 c, float dist){
  float r=length(c.xz)*sign(c.x+1e-6), y=c.y/.075;
  float w=.05*sqrt(max(1.-y*y*.8,0.))*(1.-.18*y);
  float q=clamp(abs(r)/max(w,1e-3),0.,1.);
  float wall=.55/sqrt(1.03-q*q)+.30;
  float in_=smoothstep(1.,.86,q)*smoothstep(1.02,.86,abs(y));
  float heat=exp(-pow((y+.18)/.62,2.));
  float weave=1.-.16*(.5+.5*sin(q*9.+y*2.))*(1.-q)-.10*(.5+.5*sin(y*34.));
  vec3 glow=mix(vec3(1.,.34,.08),uLampColor*vec3(1.,1.1,1.2),heat);
  return uLamp*(glow*in_*wall*weave*(.35+4.2*heat*heat)+uLampColor*(.42*exp(-dist*22.)+.10*exp(-dist*7.)));
}

/* Everything a ray meets once it is inside the lens: the lamp, its stand, and the far glass. */
vec3 interior(vec3 o, vec3 d, float n, float turn){
  vec3 col=vec3(0.);
  float tc=-dot(o.xz,d.xz)/max(dot(d.xz,d.xz),1e-5);
  vec3 c=o+d*tc; float dy=max(abs(c.y)-.03,0.); float dist=sqrt(dot(c.xz,c.xz)+dy*dy);
  col+=lampLight(c,dist);
  if(dist<.038) return col;
  // Stand under the lamp.
  float R=.06, B=dot(o.xz,d.xz), A=dot(d.xz,d.xz), D=B*B-A*(dot(o.xz,o.xz)-R*R);
  if(D>0.){ float t=(-B-sqrt(D))/A; vec3 h=o+d*t;
    if(t>0.&&h.y<-.12){ vec3 nn=vec3(h.x,0.,h.z)/R; vec3 rr=reflect(d,nn);
      float up=-h.y-.1; float lit=.0016/(up*up+.0012)*(.25+.75*max(0.,-dot(nn.xz,d.xz)));
      return col+uBar+envi(toWorld(rr,turn),.55)*vec3(.55,.45,.30)*.16+uLampColor*uLamp*lit; } }
  // Far side: which of the eight flats does the ray reach first?
  float best=1e6; float k=0.;
  for(int i=0;i<8;i++){ float a=float(i)*PANEL; vec3 nn=vec3(sin(a),0.,cos(a)); float q=dot(nn,d); if(q<1e-4) continue;
    float t=(1.-dot(nn,o))/q; if(t>0.&&t<best){ best=t; k=a; } }
  if(best>1e5) return col+envi(toWorld(d,turn),.35);
  float cs=cos(k), sn=sin(k);
  mat3 M=mat3(cs,0.,sn, 0.,1.,0., -sn,0.,cs); // lens frame to that panel
  vec3 p=M*o, e=M*d; float turn2=turn+k;
  float t=best;
  // Pull the hit back onto the curved envelope for the outer prisms.
  for(int i=0;i<4;i++){ vec3 h=p+e*t; float r=length(h.xy); float z=min(1.,envZ(r)); t-=(h.z-z)/max(e.z+.35,.35); t=max(t,0.); }
  vec3 h=p+e*t; float r=length(h.xy);
  float th=atan(r,max(h.z,1e-3));
  if(th>CATA_END-.01||h.z<.2){ // open top and bottom: roof lining or turntable
    vec3 w=toWorld(e,turn2); return col+uRoom*(w.y>0.?1.:.6)+uLampColor*uLamp*.03; }
  float edge=h.z*TAN_HALF-abs(h.x);
  if(edge<.016) return col+metalFar(toWorld(e,turn2));
  int id; float shade=1.;
  if(r<R_DIO){ float q=(r*r-R2_EYE)/R2_STEP; id=q<0.?0:1+int(floor(q)); id=min(id,ND-1); h.z=1.; }
  else { float q=(th-CATA_START)/CATA_STEP; if(q<0.) return col+metalFar(toWorld(e,turn2));
    int j=int(floor(q)); float fr=fract(q); id=ND+min(j,NR-ND-1);
    vec2 P=mix(uRingA[id].xy,uRingA[id].zw,fr); h=vec3(h.xy/r*P.x,P.y); r=P.x;
    }
  vec2 er=h.xy/max(r,1e-4);
  vec4 RA=uRingA[id]; vec2 g=RA.zw-RA.xy; vec2 m=normalize(vec2(g.y,-g.x));
  vec3 N=vec3(m.x*er,m.y); float ci=-dot(e,N);
  if(ci<=0.) { return col+envi(toWorld(e,turn2),.4)*.35; }
  float F=fres(ci,n);
  vec3 refl=reflect(e,N);
  vec3 g2=refract(e,N,1./n);
  float thr=1.-F, path=0.; bool matte;
  bool ok=prism(id,h,g2,n,thr,path,matte);
  vec3 tr=!ok?envi(toWorld(g2,turn2),.4)*.2: matte?ground(h,g2,turn2):envi(toWorld(g2,turn2),.05);
  col+=tr*thr*exp(-uAbsorb*path*3.)+F*(uLampColor*uLamp*.04+uRoom*.8+envi(toWorld(refl,turn2),.5)*.35);
  return col;
}

vec3 specWeight(float x){ // x from 0 (red) to 1 (blue)
  vec3 k=(vec3(x)-vec3(.16,.5,.84))/.24; return exp(-k*k);
}

void main(){
  int id=int(vRing+.5); int face_=int(vFace+.5);
  vec3 dPx=dFdx(vQ), dPy=dFdy(vQ), dNx=dFdx(vN), dNy=dFdy(vN);
  bool lensFace=id<ND&&face_==2; vec3 view=vP-vCam;
  vec3 sum=vec3(0.), wsum=vec3(0.);
  vec3 N0=lensFace?normalize(vec3(face(length(vP.xy),id)*normalize(vP.xy+1e-6),1.)):normalize(vN), V0=normalize(view);
  if(!lensFace&&(face_==1||face_==2)){ float r=length(vP.xy); vec2 er=vP.xy/r; vec2 m=cushion(id,vec2(r,vP.z),vec2(dot(vN.xy,er),vN.z),1.5); N0=normalize(vec3(m.x*er,m.y)); }
  vec3 refl=vec3(0.);
  // Ground and set by hand: every ring sits a hair off true, and the polish has a slow wave in it.
  float key=vPanel*31.+vRing;
  vec3 hand=(vec3(hash(vec3(key,1.,3.)),hash(vec3(key,7.,2.)),.5)-.5)*(face_==2||face_==1?.02:0.);
  vec3 wp=vP*vec3(7.,7.,3.)+key*3.7; hand.xy+=(vec2(noise(wp),noise(wp+19.))-.5)*.009;
  N0=normalize(N0+hand);
  // First reflection off the outside.
  { vec3 r=reflect(V0,N0); float F=fres(-dot(V0,N0),1.52);
    float bl=lensFace?.02:clamp(length(dNx)+length(dNy),0.,.5);
    refl=envi(toWorld(r,vTurn),bl*.6)*F; }
  if(face_==4){ // the arris: a fine ground edge that catches light from every side
    vec3 g=refract(V0,N0,1./1.52); vec3 w=toWorld(vec3(vP.xy/max(length(vP.xy),1e-3),.35),vTurn);
    vec3 glint=sky(normalize(w*vec3(1.,.25,1.)+vec3(0.,.12,0.)),.45);
    outColor=squeeze(envi(toWorld(reflect(V0,N0),vTurn),.16)*.42+envi(toWorld(g,vTurn),.45)*.12+glint*(id<ND?.10:.24)+uLampColor*uLamp*.03/dot(vP,vP)); return; }
  if(face_==3){ outColor=squeeze(ground(vP,V0,vTurn)+refl*.4); return; }
  float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); // spreads wavelengths between neighbours
  for(int s=0;s<SAMPLES;s++){
    float x=(float(s)+ign)/float(SAMPLES);
    vec2 j=vec2(fract(float(s)*.7548776662+.25),fract(float(s)*.5698402910+.65))-.5;
    vec3 p=vP+dPx*j.x+dPy*j.y;
    vec3 v=normalize(p-vCam);
    vec3 nn=lensFace?normalize(vec3(face(length(p.xy),id)*normalize(p.xy+1e-6),1.)+hand*1.4):N0;
    float n=${f(N_GLASS)}+(x-.5)*uDisperse;
    vec3 w=specWeight(x); wsum+=w;
    float ci=-dot(v,nn); float F=fres(max(ci,0.),n);
    vec3 d=refract(v,nn,1./n);
    float thr=1.-F, path=0.; bool matte;
    vec3 q=p-nn*1e-4;
    bool ok=prism(id,q,d,n,thr,path,matte);
    vec3 c;
    if(!ok) c=envi(toWorld(d,vTurn),.5)*.25;
    else if(matte) c=ground(q,d,vTurn);
    else if(dot(d,q)<0.) c=interior(q,d,n,vTurn);
    else c=envi(toWorld(d,vTurn),.3);
    sum+=w*c*thr*exp(-uAbsorb*path*3.);
  }
  float dust=noise(vP*38.+key)*noise(vP*vec3(11.,11.,5.)+key);
  refl+=dust*dust*.035*sky(normalize(toWorld(N0,vTurn)+vec3(0.,.1,0.)),.8);
  outColor=squeeze(sum/wsum+refl);
}`;

export const metalFragment = COMMON + /* glsl */ `
centroid in vec3 vP; centroid in vec3 vN; in vec3 vQ; flat in float vRing; flat in float vFace; flat in float vTurn; flat in vec3 vCam;
layout(location=0) out vec4 outColor;
uniform vec3 uMetal;
vec3 toWorld(vec3 d, float a){ float c=cos(a), s=sin(a); return vec3(c*d.x+s*d.z, d.y, -s*d.x+c*d.z); }
void main(){
  vec3 N=normalize(vN), V=normalize(vP-vCam);
  float wear=noise(vP*vec3(40.,5.,40.))*.5+noise(vP*vec3(9.,3.,9.))*.5;
  N=normalize(N+(vec3(noise(vP*vec3(150.,6.,150.)),.5,noise(vP*vec3(150.,6.,150.)+17.))-.5)*.035);
  vec3 r=reflect(V,N);
  float rough=mix(.16,.34,wear);
  vec3 F=uMetal+(1.-uMetal)*pow(1.-max(-dot(V,N),0.),5.);
  vec3 c=envi(toWorld(r,vTurn),rough)*F*mix(1.,.72,wear);
  c+=envi(toWorld(normalize(N+vec3(0.,.4,0.)),vTurn),.9)*uMetal*.10;
  c+=uLampColor*uLamp*uMetal*.05*max(0.,-dot(N,normalize(vP)))/(dot(vP,vP));
  if(vP.y<-1.3) c*=mix(1.,.28,smoothstep(.5,.95,N.y)); // the turntable lies in the shadow of the lens
  if(vP.y<-1.621){ // the column is iron under many coats of green paint, darker just below the turntable
    float gloss=.04+.55*pow(1.-max(-dot(V,N),0.),5.);
    c=envi(toWorld(normalize(N+vec3(0.,.25,0.)),vTurn),.95)*vec3(.026,.048,.044)+envi(toWorld(r,vTurn),.30)*gloss;
    c*=mix(.35,1.,smoothstep(1.62,2.5,-vP.y));
  }
  outColor=squeeze(c);
}`;

/** The room behind the lens, out of focus: sky through the lantern windows. */
export const backVertex = /* glsl */ `
out vec3 vDir; uniform mat4 uInvViewProj;
void main(){ vec4 a=uInvViewProj*vec4(position.xy,1.,1.); vec4 b=uInvViewProj*vec4(position.xy,-1.,1.);
  vDir=a.xyz/a.w-b.xyz/b.w; gl_Position=vec4(position.xy,.9999,1.); }`;
export const backFragment = COMMON + /* glsl */ `
in vec3 vDir; layout(location=0) out vec4 outColor; uniform float uBackBlur, uBackBars;
void main(){ gBars=uBackBars; outColor=squeeze(envi(normalize(vDir),uBackBlur)); }`;

export const quadVertex = `out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export const downFragment = /* glsl */ `precision highp float; in vec2 vUv; layout(location=0) out vec4 o; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uKnee;
void main(){ vec3 c=vec3(0.); float w=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 s=texture(tSrc,vUv+vec2(x,y)*uTexel*1.5).rgb; if(uKnee>0.){ s/=max(1.-max(max(s.r,s.g),s.b),1e-3); float l=max(max(s.r,s.g),s.b); s*=smoothstep(uKnee,uKnee*3.,l); s=min(s,vec3(14.)); }
    float k=(x==0?2.:1.)*(y==0?2.:1.); c+=s*k; w+=k; }
  o=vec4(c/w,1.); }`;
export const upFragment = /* glsl */ `precision highp float; in vec2 vUv; layout(location=0) out vec4 o; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
void main(){ vec3 c=vec3(0.);
  c+=texture(tSrc,vUv+uTexel*vec2(-1.,-1.)).rgb+texture(tSrc,vUv+uTexel*vec2(1.,-1.)).rgb+texture(tSrc,vUv+uTexel*vec2(-1.,1.)).rgb+texture(tSrc,vUv+uTexel*vec2(1.,1.)).rgb;
  c+=2.*(texture(tSrc,vUv+uTexel*vec2(-1.,0.)).rgb+texture(tSrc,vUv+uTexel*vec2(1.,0.)).rgb+texture(tSrc,vUv+uTexel*vec2(0.,1.)).rgb+texture(tSrc,vUv+uTexel*vec2(0.,-1.)).rgb);
  c+=4.*texture(tSrc,vUv).rgb; o=vec4(c/16.*uGain,1.); }`;
export const gradeFragment = /* glsl */ `precision highp float; in vec2 vUv; layout(location=0) out vec4 o;
uniform sampler2D tScene, tBloom; uniform vec2 uTap; uniform float uExposure, uBloom, uSoft; uniform vec3 uWords; uniform vec3 uDusk, uDuskColor;
/* Film-like response: channels lean on each other as they get bright, so hot light goes white. */
vec3 film(vec3 c){
  const mat3 I=mat3(.86,.07,.05, .10,.85,.10, .04,.08,.85), O=mat3(1.186,-.095,-.058, -.135,1.202,-.133, -.051,-.107,1.191);
  c=I*max(c,0.);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  c=O*c; return clamp(c,0.,1.);
}
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){
  vec2 t=vec2(uTap.x,-uTap.y);
  vec3 c=(texture(tScene,vUv+t).rgb+texture(tScene,vUv-t).rgb+texture(tScene,vUv+uTap).rgb+texture(tScene,vUv-uTap).rgb)*.25;
  // Drawn at the screen's own size nothing averages the finest colour, so here colour is smoothed and brightness stays sharp.
  if(uSoft>0.){ const vec3 L=vec3(.2126,.7152,.0722); c*=min(dot(texture(tScene,vUv).rgb,L)/max(dot(c,L),1e-4),.999/max(max(max(c.r,c.g),c.b),1e-4)); }
  c/=max(1.-max(max(c.r,c.g),c.b),1e-3); c+=texture(tBloom,vUv).rgb*uBloom;
  c=mix(c,uDuskColor,uDusk.z*smoothstep(uDusk.x,uDusk.y,vUv.y)); // dark coming up from the sea
  c=film(c*uExposure);
  // Where words cross the glass, only its glare is held back: dark stays dark, bright is capped.
  float words=uWords.z*smoothstep(uWords.x-.14,uWords.x,vUv.y)*smoothstep(uWords.y+.14,uWords.y,vUv.y);
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(c,c*.14/(.14+l),words);
  c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));
  o=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.); // half a level of dither, against banding only
}`;
