/* Material Frequency: three original editorial animations. */
(()=>{
const W=1920,H=1080,P=Math.PI,T=P*2;
const S={
 press:{n:19201,title:'Offset Press',seconds:12},
 cabinet:{n:19202,title:'Parallax Cabinet',seconds:31},
 thread:{n:19203,title:'Common Thread',seconds:61}
};
const cl=(x)=>Math.min(1,Math.max(0,x)), sm=x=>{x=cl(x);return x*x*(3-2*x)},er=(t,a,b)=>sm((t-a)/(b-a)),m=(a,b,t)=>a+(b-a)*t;
const rp=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
function txt(c,s,x,y,sz,k,f='MotionHeavy',a='left'){c.textAlign=a;c.textBaseline='alphabetic';c.font=sz+'px '+f;c.fillStyle=k;c.fillText(s,x,y)}
function stroke(c,pts,k,w=1,close=false){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);if(close)c.closePath();c.strokeStyle=k;c.lineWidth=w;c.stroke()}
function poly(c,pts,k){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();c.fillStyle=k;c.fill()}
function circ(c,x,y,r,k){c.beginPath();c.arc(x,y,r,0,T);c.fillStyle=k;c.fill()}
function box(c,x,y,w,h){c.beginPath();c.rect(x,y,w,h);c.clip()}
function ratio(c,x,y,w,h,k,v){rp(c,x,y,w,h,'#939080');rp(c,x,y,w*cl(v),h,k)}
function reg(c,x,y,k){
 c.beginPath();c.arc(x,y,16,0,T);c.strokeStyle=k;c.lineWidth=1.7;c.stroke();
 stroke(c,[[x-25,y],[x+25,y]],k,1.7);stroke(c,[[x,y-25],[x,y+25]],k,1.7);
}
function press(c,t){
 const paper='#eee3cd',black='#241e2a',rust='#bb432d',blue='#3f66b0';
 rp(c,0,0,W,H,paper);
 const push=er(t,0,2.3),align=er(t,6.5,9.3),end=er(t,10,11.95);
 txt(c,'MATERIAL FREQUENCY / SHEET 01',67,69,17,black,'MotionMono');txt(c,'SYNTHETIC PRINT STUDY',1853,69,17,black,'MotionMono','right');stroke(c,[[66,99],[1854,99]],black,1.2);
 const bandY=210;
 c.save();box(c,67,bandY,1786,570);
 rp(c,67,bandY,1786,570,black);
 const stages=['OFFSET','PRESS'];
 const slide=er(t,3.7,5.7);
 const logo=(colour,dx,dy)=>{
  txt(c,stages[0],m(-780,103,push)+dx+53*Math.sin(t*2)*(1-align),m(562,354,slide)+dy,296,colour);
  txt(c,stages[1],m(2100,796,push)+dx-26*Math.sin(t*2)*(1-align),m(753,666,slide)+dy,274,colour);
 };
 logo(blue,-28*(1-align)+10,26*(1-align));logo(rust,22*(1-align),-18*(1-align)); logo(paper,0,0);
 for(let i=0;i<11;i++){
  let base=236+i*57,w=110+45*Math.sin(i*.7+t*2);
  let x=(t*205+i*207)%2030-140;
  c.globalAlpha=.29*(1-align);
  rp(c,x,base,w,i%3===0?4:1.5,i%2?blue:rust);
 }
 c.globalAlpha=1;
 for(let i=0;i<5;i++){
  let x=1310+111*i;
  let height=305+210*Math.sin(t*.8+i*.62);let y=730-height;
  c.save();box(c,x,y,64,height);
  for(let j=0;j<30;j++)stroke(c,[[x,y+j*17],[x+72,y+j*17+19]],i%2?rust:blue,5);
  c.restore();
 }
 if(t>10){const x=-700+2700*end;poly(c,[[x-400,200],[x,200],[x-320,795],[x-720,795]],rust);}
 c.restore();
 const rows=[['01','SEPARATE'],['02','SHIFT'],['03','REGISTER']];
 for(let i=0;i<rows.length;i++){
  const x=67+i*600,y=826,b=t<3.7?0:t<7?1:2,chosen=i===b;
  stroke(c,[[x,y],[x+526,y]],chosen?rust:black,chosen?5:1);
  txt(c,rows[i][0],x,y+42,19,rust,'MotionMono');txt(c,rows[i][1],x+45,y+46,27,black);
 }
 reg(c,90,157,black);reg(c,1830,157,black);
 const x=100+880*(.5+.5*Math.sin(t*.72));reg(c,x,962,rust);
 txt(c,'FIG. 01 — THE MISREGISTER IS THE MOTION',69,1034,14,black,'MotionMono');
 txt(c,t.toFixed(2)+' S / 12.0',1850,1034,15,black,'MotionMono','right');
}
function cabinet(c,t){
 const bg='#11112c',light='#e5dffb',dim='#9692c6',edge='#6a6ed9',mint='#baddcd',violet='#b094f3';
 const g=c.createRadialGradient(950,520,70,950,540,960);g.addColorStop(0,'#322e65');g.addColorStop(1,bg);rp(c,0,0,W,H,g);
 const u=er(t,0,6),a=er(t,6,15),b=er(t,17,25),z=er(t,26,31);
 let pitch=.15+.43*a-.54*b,spin=t*.18+.61*b;
 txt(c,'P A R A L L A X    C A B I N E T',960,125,53,light,'MotionSerif','center');
 txt(c,'A STUDY IN OCCLUSION  /  AAA-02',960,164,15,dim,'MotionMono','center');
 stroke(c,[[68,76],[302,76]],dim);stroke(c,[[1618,76],[1852,76]],dim);
 for(let i=0;i<20;i++){const yy=222+i*33;stroke(c,[[184,yy],[1734,yy]],'rgba(190,185,235,.10)',1);}
 for(let i=0;i<31;i++){const x=210+i*50;stroke(c,[[x,224],[x,850]],'rgba(190,185,235,.10)',1);}
 const model=[];
 const sc=.73+.27*u-.07*z;
 function project(x,y,z,xo=0,yo=0){
  const X=x*Math.cos(spin)-z*Math.sin(spin),Z=x*Math.sin(spin)+z*Math.cos(spin);
  const Y=y*Math.cos(pitch)-Z*Math.sin(pitch),d=y*Math.sin(pitch)+Z*Math.cos(pitch);
  const q=830/(830-d);return [960+xo+X*q*sc,554+yo+Y*q*sc,d];
 }
 const tones=['#544bae','#a499e8','#d3c9ff','#7e92e9','#a8d7c6','#f2d0ff'];
 for(let row=-2;row<=2;row++)for(let col=-3;col<=3;col++){
  const j=(row+2)*7+col+3;const span=142-12*b;const layer=64*Math.sin(t*.9+j*.46)*(a*.9+.12)+30*Math.cos(t*.4+j*.9);
  const w=m(52,40,b),h=m(85,61,b);
  const x=col*span,y=row*119, depth=layer+Math.cos(j*2)*18;
  const corners=[[-w,-h],[w,-h],[w,h],[-w,h]];
  const bot=corners.map(([xx,yy])=>project(x+xx,y+yy,depth-18));
  const top=corners.map(([xx,yy])=>project(x+xx,y+yy,depth+34));
  const zavg=top.reduce((s,p)=>s+p[2],0)/4;
  model.push({top,bot,zavg,j,depth});
 }
 const bounds=model.flatMap(o=>[...o.top,...o.bot]);
 const xx=bounds.map(p=>p[0]),yy=bounds.map(p=>p[1]);
 const x0=Math.min(...xx),x1=Math.max(...xx),y0=Math.min(...yy),y1=Math.max(...yy);
 const fit=Math.min(.97,1450/(x1-x0),680/(y1-y0));
 const frame=p=>[960+(p[0]-(x0+x1)*.5)*fit,545+(p[1]-(y0+y1)*.5)*fit];
 model.sort((a,b)=>a.zavg-b.zavg);
 for(const cell of model){
  const j=cell.j, f=(j%6);
  const lower=cell.bot.map(frame), upper=cell.top.map(frame);
  poly(c,lower,'#151637');
  for(let k=0;k<4;k++){const q=(k+1)%4;poly(c,[lower[k],lower[q],upper[q],upper[k]],['#222450','#6e69a8','#484776','#838fbd'][k]);}
  const fill=tones[f];poly(c,upper,fill);
  stroke(c,upper,'rgba(247,237,255,.68)',1.6,true);
  const yy=.22+.31*(.5+.5*Math.sin(t*3.2+j*.64)), xx=.12+.11*Math.cos(t+j*.42);
  const pt=(a,b)=>{const x=m(upper[0][0],upper[1][0],a),y=m(upper[0][1],upper[1][1],a),x2=m(upper[3][0],upper[2][0],a),y2=m(upper[3][1],upper[2][1],a);return [m(x,x2,b),m(y,y2,b)]};
  stroke(c,[pt(.12,yy),pt(.88,yy),pt(.88,.88),pt(.51,.88)],'#302b58',1.45);
  if(f===2||f===4){const [xx1,yy1]=pt(xx,.69);circ(c,xx1,yy1,4,'#302b58');}
 }
 const active=t<6?0:t<17?1:t<26?2:3;
 const names=['0.1 / ASSEMBLE','0.2 / OCCLUDE','0.3 / REVERSE','0.4 / RESOLVE'];
 for(let i=0;i<4;i++){const x=285+i*340;rp(c,x-18,924,4,35,i===active?mint:'#5a5488');txt(c,names[i],x,950,17,i===active?light:dim,'MotionMono');}
 txt(c,'FIG.02   /   PROJECTIVE PAPER RELIEF',69,1030,14,dim,'MotionMono');
 txt(c,t.toFixed(2)+' / 31.0 S',1848,1030,14,dim,'MotionMono','right');
}
function thread(c,t){
 const paper='#dacdb0',ink='#312821',dark='#3b3d2c',sage='#b9b78c',sun='#c8804c';
 const section=Math.min(3,Math.floor(t/15.25));const local=t-section*15.25;
 const swap=er(local,0,2.2),breath=er(local,2.1,7.2),fold=er(local,10.1,14.9);
 const dims=[[120,273,1680,520],[245,190,1430,680],[370,150,1180,775],[116,262,1688,560]];
 const cur=dims[section],prior=dims[Math.max(0,section-1)];const [x,y,w,h]=cur.map((v,i)=>m(prior[i],v,swap));
 rp(c,0,0,W,H,paper);
 for(let j=0;j<161;j++){const yy=j*7+2;rp(c,0,yy,W,1,'rgba(75,57,45,.07)');}
 stroke(c,[[70,77],[1850,77]],ink,1);
 txt(c,'MATERIAL FREQUENCY   /   TEXTILE STUDY 03',71,59,14,ink,'MotionMono');txt(c,'WEFT + WARP  /  01.01',1850,59,14,ink,'MotionMono','right');
 const heads=['Common Thread','Crossing paths','A fabric of signals','Common ground'];
 const titleY=section===2?138:section===1?145:204;
 txt(c,heads[section],960,titleY,section===2?60:79,ink,'MotionSerif','center');
 c.save();box(c,x,y,w,h);
 rp(c,x,y,w,h,dark);
 const nc=96,nr=48;
 const Hues=['#b66c48','#4a705a','#c3b488','#d1814d','#668f84','#725e78','#cfad72'];
 function cord(u,v){
  const arch=Math.sin(u*P)*Math.sin(v*P);
  const f=section===2?.18:.09;
  const wx=u+(f*arch*Math.sin(v*P*3+t*.34))*(.35+.65*breath);
  const wy=v+(.045+.11*fold)*arch*Math.cos(5.6*u+t*.33+section*.7)+.035*Math.sin((u+v)*7+t*.63)*Math.sin(v*P);
  return [x+w*wx,y+h*wy];
 }
 for(let i=0;i<=nc;i++){
  const u=i/nc;
  const pts=Array.from({length:26},(_,j)=>cord(u,j/25));
  const a=section===0?u:section===1?Math.floor(u*7)/7:section===2?Math.sin(u*15)/2+.5:1-u;
  const idx=Math.floor(cl(a+.13*Math.sin(t*.78+i*.31))*6);
  stroke(c,pts,Hues[idx],section===0?6.0:section===3?8:7);
  if(i%4===0)stroke(c,pts,'#ebcda1',.7);
 }
 const enabled=section===0?Math.round(er(t,2,10)*nr):nr;
 for(let j=0;j<=enabled;j++){
  const v=j/nr;const a=.5+.5*Math.sin(v*9+t*.9);
  const v2=section===2?m(v,v*v,breath*.45):v;
  for(let col=0;col<48;col++){
   const off=(j+Math.floor(t*.5))%2===0?.003:0;const u=cl(col/48+off),l=cl(u+.0135);
   const pt=[cord(u,v2),cord((u+l)/2,v2),cord(l,v2)];
   const select=section===1? Math.floor((Math.floor(col/6)+Math.floor(j/6))%2===0?2+a*2:a*3):Math.round(a*4+Math.sin(col*.3)*.4);
   stroke(c,pt,Hues[Math.max(0,Math.min(6,select))],section===3?5.4:4.2);
  }
 }
 const drift=.12+.76*(.5+.5*Math.sin(local*.55+section));const [tx,ty]=cord(drift,.65);
 circ(c,tx,ty,8,'#ffe2a4');stroke(c,[[tx,ty],[tx-45,ty-45],[tx-144,ty-45]],'#f6d39f',2);txt(c,'SHUTTLE',tx-146,ty-57,14,'#ffe2a4','MotionMono');
 c.restore();
 stroke(c,[[x-10,y-10],[x+w+10,y-10],[x+w+10,y+h+10],[x-10,y+h+10]],ink,2,true);
 const captions=['I. ORDER / ON THE LOOM','II. PAIR / ACROSS THE GRAIN','III. SHIFT / OUT OF ALIGNMENT','IV. RESOLVE / WOVEN TOGETHER'];
 const fy=980;stroke(c,[[70,fy-27],[1850,fy-27]],ink,1.4);
 txt(c,captions[section],71,fy+11,17,ink,'MotionMono');
 for(let i=0;i<4;i++){const xx=670+i*160;rp(c,xx,fy+1,120,4,'#a7997b');rp(c,xx,fy+1,120*(i<section?1:i===section?local/15.25:0),4,sun);}
 txt(c,t.toFixed(2)+' S / 61.0',1849,fy+10,15,ink,'MotionMono','right');
 txt(c,'FIG.03   /   FROM SEPARATE THREADS TO ONE SURFACE',70,1032,14,ink,'MotionMono');
}
const scenes={press,cabinet,thread};
function paint(c,key,t){c.save();c.setTransform(1,0,0,1,0,0);c.lineJoin='round';c.lineCap='round';scenes[key](c,Math.max(0,Math.min(S[key].seconds,t)));c.restore();}
globalThis.MotionDemo={W,H,S,paint};
})();
