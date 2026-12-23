/*
TOOL: engine.js - drawing helpers for the Mechanism Library
FAMILY: engineering-tools
VERSION: 1.0.0
DATE: 2026-12-23
CHAT: Mechanism models and 500-mechanism library
CHANGES: 1.0.0 - first version
*/
/* ---------- drawing engine: y is up, view is 200 x 150 units, origin at centre ---------- */
const {PI,sin,cos,tan,atan2,hypot,sqrt,abs,min,max,floor,round,sign,acos,asin,tanh}=Math, T=2*PI;
let X, INK='#16202a', BG='#fff';
const C={in:'#f08a00',a:'#2f7fd6',b:'#8ec5f2',out:'#ffd23f',g:'#9aa5b1',l:'#dde4ea',d:'#4a5a6a'};
const M={}, D=(name,f,o={})=>{M[name]={f,...o}};
const pol=(o,r,a)=>[o[0]+r*cos(a),o[1]+r*sin(a)], mid=(a,b,f=.5)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]), ang=(a,b)=>atan2(b[1]-a[1],b[0]-a[0]), mod=(a,n)=>((a%n)+n)%n;
const wrap=a=>mod(a+PI,T)-PI, clamp=(x,a,b)=>max(a,min(b,x)), ease=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
/* circle-circle intersection; s=1 gives the point left of the line a->b */
const cc=(a,ra,b,rb,s=1)=>{const d=dist(a,b)||1e-9,x=(d*d+ra*ra-rb*rb)/2/d,h=sqrt(max(0,ra*ra-x*x)),u=[(b[0]-a[0])/d,(b[1]-a[1])/d];return[a[0]+u[0]*x-s*h*u[1],a[1]+u[1]*x+s*h*u[0]]};
/* slide on a line through o at angle f, rod length L from point q */
const slide=(q,L,o,f)=>{const u=[cos(f),sin(f)],d=[q[0]-o[0],q[1]-o[1]],p=d[0]*u[0]+d[1]*u[1],n=d[1]*u[0]-d[0]*u[1];return pol(o,p+sqrt(max(0,L*L-n*n)),f)};
/* integral of a 2*PI-periodic speed, for clutches and brakes */
const integ=(w,t)=>{const N=80,k=floor(t/T),r=t-k*T;let full=0,part=0;for(let i=0;i<N;i++){full+=w((i+.5)*T/N)*T/N;part+=w((i+.5)*r/N)*r/N}return k*full+part};
const paint=(fill,w=1.3)=>{if(fill){X.fillStyle=fill;X.fill()}if(w){X.strokeStyle=INK;X.lineWidth=w;X.stroke()}};
const trace=(p,close=true)=>{X.beginPath();p.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));if(close)X.closePath()};
const poly=(p,c,w)=>{trace(p);paint(c,w)};
const line=(p,c=INK,w=1.3,dash)=>{X.save();trace(p,false);X.lineCap=X.lineJoin='round';X.strokeStyle=c;X.lineWidth=w;if(dash)X.setLineDash(dash);X.stroke();X.restore()};
const bar=(p,c,w=7)=>{line(p,INK,w+2.4);line(p,c,w)};           // rounded bar with outline
const disc=(c,r,f,w)=>{X.beginPath();X.arc(c[0],c[1],max(0,r),0,T);paint(f,w)};
const ring=(c,r,r2,f)=>{X.beginPath();X.arc(c[0],c[1],r,0,T);X.moveTo(c[0]+r2,c[1]);X.arc(c[0],c[1],r2,0,T,true);paint(f)};
const box=(c,w,h,f,a=0,lw)=>{const q=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];poly(q.map(p=>{const s=sin(a),k=cos(a);return[c[0]+p[0]*k-p[1]*s,c[1]+p[0]*s+p[1]*k]}),f,lw)};
const rect=(x0,y0,x1,y1,f,w)=>poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],f,w);
const pin=(c,r=2.6,f=BG)=>disc(c,r,f);
const hatch=(x0,x1,y)=>{line([[x0,y],[x1,y]]);for(let x=x0+3;x<=x1;x+=5)line([[x,y],[x-4,y-4]],INK,.8)};
const gnd=c=>{poly([c,[c[0]-7,c[1]-10],[c[0]+7,c[1]-10]],C.g);hatch(c[0]-10,c[0]+10,c[1]-10);pin(c)};
const link=(a,b,c,w=7)=>{bar([a,b],c,w);pin(a,2.2);pin(b,2.2)};
const path=(f,n=120,per=T,c=C.d)=>{const p=[];for(let i=0;i<=n;i++)p.push(f(i*per/n));line(p,c,1.2,[3,3])};
const text=(s,x,y,z=9,al='center',c=INK)=>{X.save();X.translate(x,y);X.scale(1,-1);X.font=`600 ${z}px system-ui,sans-serif`;X.textAlign=al;X.fillStyle=c;X.fillText(s,0,0);X.restore()};
const spring=(a,b,n=7,w=6,c=C.d)=>{const p=[a],u=ang(a,b),d=dist(a,b);for(let i=0;i<=2*n;i++){const q=pol(a,d*(.08+.84*i/2/n),u);p.push(pol(q,(i%2?1:-1)*w/2,u+PI/2))}p.push(b);line(p,c,1.8)};
const arrow=(a,b,c=INK)=>{const u=ang(a,b);line([a,b],c,1.8);poly([b,pol(b,6,u+2.7),pol(b,6,u-2.7)],c,0)};
/* simplified gear teeth; o.in = internal ring, o.only(bodyAngle) = partial teeth */
const gearPts=(c,r,n,a,m,o={})=>{const s=o.in?-1:1,ro=r+s*m,ri=r-s*1.15*m,p=[],q=T/n;for(let k=0;k<n;k++){const t=k*q;if(o.only&&!o.only(wrap(t))){for(let j=-2;j<3;j++)p.push(pol(c,ri,a+t+j*q/4.01));continue}
 p.push(pol(c,ri,a+t-q*.36),pol(c,ro,a+t-q*.13),pol(c,ro,a+t+q*.13),pol(c,ri,a+t+q*.36))}return p};
const gear=(c,r,n,a,col,o={})=>{const m=o.m||2*r/n,p=gearPts(c,r,n,a,m,o);if(o.in){X.beginPath();X.arc(c[0],c[1],o.R||r+m*4,0,T);p.reverse().forEach((q,i)=>i?X.lineTo(...q):X.moveTo(...q));X.closePath();paint(col);return}
 poly(p,col);if(!o.bare){const h=max(3,r*.22);if(r>13)for(let k=0;k<3;k++)disc(pol(c,r*.55,a+k*T/3),r*.17,BG);disc(c,h,C.l);line([pol(c,h,a),pol(c,r*.8,a)],INK,1.6)}};
const mesh=(a,n1,f,n2)=>f+PI+PI/n2-(a-f)*n1/n2;                 // angle of gear 2 lying in direction f from gear 1
const rack=(x0,x1,y,up,m,sh,col,h=7)=>{const p=PI*m,s=up?1:-1,q=[[x0,y-s*h],[x0,y-s*1.15*m]];for(let k=floor((x0-sh)/p);k<(x1-sh)/p+1;k++){const x=(k+.5)*p+sh;if(x-p*.4<x0||x+p*.4>x1)continue;q.push([x-p*.38,y-s*1.15*m],[x-p*.12,y+s*m],[x+p*.12,y+s*m],[x+p*.38,y-s*1.15*m])}q.push([x1,y-s*1.15*m],[x1,y-s*h]);poly(q,col)};
/* screw seen from the side; crest on top at x = k*p + s */
const screw=(x0,x1,y,r,p,s,col,left)=>{rect(x0,y-r*.72,x1,y+r*.72,col);X.save();X.beginPath();X.rect(x0,y-r-2,x1-x0,2*r+4);X.clip();for(let k=floor((x0-s)/p)-1;k<(x1-s)/p+1;k++){const x=k*p+s,d=(left?-.5:.5)*p,w=p*.16;poly([[x-w,y+r],[x+w,y+r],[x+d+w,y-r],[x+d-w,y-r]],col,1)}X.restore()};
const turnLines=(x0,x1,y,r,a,n=6)=>{for(let k=0;k<n;k++){const b=a+k*T/n;if(sin(b)>0)line([[x0,y+r*cos(b)],[x1,y+r*cos(b)]],INK,1)}};
/* belt round wheels [{c,r,s}], s=+1 wheel left of the belt path, -1 right */
const belt=(ws,move,col=C.d,w=3.4,dash=[7,7])=>{const n=ws.length,seg=ws.map((a,i)=>{const b=ws[(i+1)%n],d=dist(a.c,b.c),q=ang(a.c,b.c)-asin((b.s*b.r-a.s*a.r)/d);return q});
 X.save();X.beginPath();ws.forEach((a,i)=>{const e=seg[i]-a.s*PI/2,f=seg[(i+n-1)%n]-a.s*PI/2;X.arc(a.c[0],a.c[1],a.r,f,e,a.s<0)});X.closePath();X.strokeStyle=INK;X.lineWidth=w+2;X.stroke();X.strokeStyle=col;X.lineWidth=w;X.stroke();X.setLineDash(dash);X.lineDashOffset=-move;X.strokeStyle=C.out;X.lineWidth=w*.55;X.stroke();X.restore()};
const wheel=(c,r,a,col)=>{disc(c,r,col);for(let k=0;k<4;k++)line([c,pol(c,r*.82,a+k*PI/2)],INK,k?1:2.6);disc(c,max(2.5,r*.18),BG)};
/* small 3D layer: collect, sort far to near, draw */
let Q=[],cam=[0,.4,0,0,1];
const view=(az,el,ox=0,oy=0,k=1)=>{Q=[];cam=[az,el,ox,oy,k]};
const P3=p=>{const [a,e,ox,oy,k]=cam,x=p[0]*cos(a)-p[1]*sin(a),y=p[0]*sin(a)+p[1]*cos(a);return[ox+k*x,oy+k*(p[2]*cos(e)+y*sin(e)),y*cos(e)-p[2]*sin(e)]};
const put=(pts,fn,bias=0)=>{const q=pts.map(P3);Q.push([q.reduce((s,p)=>s+p[2],0)/q.length+bias,()=>fn(q)])};
const bar3=(p,c,w=5,b)=>{for(let i=1;i<p.length;i++)put([p[i-1],p[i]],q=>bar(q,c,w),b)};
const poly3=(p,c,al=1,b)=>put(p,q=>{X.save();X.globalAlpha=al;trace(q);X.fillStyle=c;X.fill();X.restore();trace(q);paint(null,1.2)},b);
const ball3=(p,r,c,b=-3)=>put([p],q=>disc(q[0],r,c),b);
const circ3=(o,r,n=48,z=0)=>Array.from({length:n},(_,i)=>[o[0]+r*cos(i*T/n),o[1]+r*sin(i*T/n),o[2]+z]);
const flush=()=>{Q.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());Q=[]};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const h=hypot(...a);return a.map(v=>v/h)},mul=(a,k)=>a.map(v=>v*k),add=(...v)=>[0,1,2].map(i=>v.reduce((s,a)=>s+a[i],0));
const eul=(p,rx,ry,rz)=>{let[x,y,z]=p;[y,z]=[y*cos(rx)-z*sin(rx),y*sin(rx)+z*cos(rx)];[x,z]=[x*cos(ry)+z*sin(ry),-x*sin(ry)+z*cos(ry)];return[x*cos(rz)-y*sin(rz),x*sin(rz)+y*cos(rz),z]};
