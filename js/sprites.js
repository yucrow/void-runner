'use strict';
/* ---------- SPRITES PRÉ-RENDERIZADOS ---------- */
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function sprite(size,fn){const c=mkCanvas(size,size);const g=c.getContext('2d');g.translate(size/2,size/2);fn(g,size/2);return c;}
function halo(g,r,color,a){
  const gr=g.createRadialGradient(0,0,r*0.2,0,0,r);
  gr.addColorStop(0,color.replace(')',','+a+')').replace('rgb','rgba'));
  gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
}
const SPR={};
function buildSprites(){
  SPR.player=sprite(56,(g)=>{
    halo(g,26,'rgb(74,210,255)',0.35);
    const bg=g.createLinearGradient(-12,-11,18,11);
    bg.addColorStop(0,'#2fa8e0');bg.addColorStop(0.5,'#bff4ff');bg.addColorStop(1,'#2fa8e0');
    g.fillStyle=bg;g.strokeStyle='rgba(230,255,255,.65)';g.lineWidth=1.4;
    g.beginPath();g.moveTo(19,0);g.lineTo(-12,12);g.lineTo(-6,0);g.lineTo(-12,-12);g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(20,80,120,.6)';g.lineWidth=1;
    g.beginPath();g.moveTo(10,0);g.lineTo(-8,7);g.moveTo(10,0);g.lineTo(-8,-7);g.stroke();
    const cg=g.createRadialGradient(3,-1,0.5,3,0,5);
    cg.addColorStop(0,'#ffffff');cg.addColorStop(1,'#37b6e8');
    g.fillStyle=cg;g.beginPath();g.arc(3,0,4.6,0,TAU);g.fill();
  });
  SPR.chaser=sprite(46,(g)=>{
    halo(g,22,'rgb(255,90,60)',0.3);
    const rg=g.createRadialGradient(-3,-3,2,0,0,15);
    rg.addColorStop(0,'#ff9a70');rg.addColorStop(0.7,'#ee4422');rg.addColorStop(1,'#99200f');
    g.fillStyle=rg;g.strokeStyle='#5c130a';g.lineWidth=1.5;
    g.beginPath();
    for(let i=0;i<20;i++){const a=i/20*TAU,r=i%2?11:15;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}
    g.closePath();g.fill();g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(5,-3.4,3,0,TAU);g.arc(5,3.4,3,0,TAU);g.fill();
    g.fillStyle='#200505';g.beginPath();g.arc(6.4,-3.4,1.5,0,TAU);g.arc(6.4,3.4,1.5,0,TAU);g.fill();
    g.strokeStyle='#3a0d06';g.lineWidth=1.4;g.beginPath();g.arc(8,0,3.4,0.25*Math.PI,0.75*Math.PI);g.stroke();
  });
  SPR.dasher=sprite(46,(g)=>{
    halo(g,22,'rgb(90,255,130)',0.3);
    const bg=g.createLinearGradient(-11,0,17,0);
    bg.addColorStop(0,'#1d7a34');bg.addColorStop(0.55,'#8dffa0');bg.addColorStop(1,'#2ecc55');
    g.fillStyle=bg;g.strokeStyle='#0c3d18';g.lineWidth=1.5;
    g.beginPath();g.moveTo(17,0);g.lineTo(-11,10);g.lineTo(-5,0);g.lineTo(-11,-10);g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(220,255,225,.7)';g.lineWidth=1;
    g.beginPath();g.moveTo(12,0);g.lineTo(-6,5);g.moveTo(12,0);g.lineTo(-6,-5);g.stroke();
    g.fillStyle='#eafff0';g.beginPath();g.arc(6,0,2.4,0,TAU);g.fill();
  });
  SPR.shooter=sprite(48,(g)=>{
    halo(g,23,'rgb(187,102,255)',0.32);
    g.rotate(Math.PI/4);
    const bg=g.createLinearGradient(-11,-11,11,11);
    bg.addColorStop(0,'#d9a6ff');bg.addColorStop(0.5,'#8a2fd0');bg.addColorStop(1,'#4d1380');
    g.fillStyle=bg;g.strokeStyle='#2a0a4a';g.lineWidth=1.6;
    g.fillRect(-11,-11,22,22);g.strokeRect(-11,-11,22,22);
    g.strokeStyle='rgba(240,210,255,.5)';g.lineWidth=1;g.strokeRect(-7,-7,14,14);
    g.rotate(-Math.PI/4);
    const cg=g.createRadialGradient(0,0,0.5,0,0,6);
    cg.addColorStop(0,'#ffffff');cg.addColorStop(1,'#b040ff');
    g.fillStyle=cg;g.beginPath();g.arc(0,0,5.4,0,TAU);g.fill();
  });
  SPR.splitter=sprite(52,(g)=>{
    halo(g,25,'rgb(62,230,193)',0.3);
    const rg=g.createRadialGradient(-4,-4,2,0,0,17);
    rg.addColorStop(0,'#b8ffe9');rg.addColorStop(0.6,'#2ec9a4');rg.addColorStop(1,'#0d6e57');
    g.fillStyle=rg;g.strokeStyle='#063f31';g.lineWidth=1.6;
    g.beginPath();g.arc(0,0,16,0,TAU);g.fill();g.stroke();
    g.fillStyle='rgba(6,70,55,.75)';
    g.beginPath();g.arc(-5,-3,4.4,0,TAU);g.fill();
    g.beginPath();g.arc(5,2,4.8,0,TAU);g.fill();
    g.beginPath();g.arc(-1,7,3.2,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.55)';
    g.beginPath();g.arc(-6,-6,2,0,TAU);g.fill();
    g.beginPath();g.arc(4,0,1.5,0,TAU);g.fill();
  });
  SPR.tank=sprite(76,(g)=>{
    halo(g,36,'rgb(255,153,51)',0.3);
    const hex=(r)=>{g.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU+Math.PI/6;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}g.closePath();};
    hex(25);g.fillStyle='#5c2c08';g.fill();
    const bg=g.createLinearGradient(-18,-18,18,18);
    bg.addColorStop(0,'#ffc07a');bg.addColorStop(0.5,'#e07818');bg.addColorStop(1,'#8a4208');
    hex(21);g.fillStyle=bg;g.fill();g.strokeStyle='#3a1c04';g.lineWidth=2;g.stroke();
    hex(12);g.strokeStyle='rgba(60,28,4,.7)';g.lineWidth=1.5;g.stroke();
    g.fillStyle='#3a1c04';
    for(let i=0;i<6;i++){const a=i/6*TAU+Math.PI/6;g.beginPath();g.arc(Math.cos(a)*17,Math.sin(a)*17,2,0,TAU);g.fill();}
    const cg=g.createRadialGradient(0,0,0.5,0,0,7);
    cg.addColorStop(0,'#ffe9c0');cg.addColorStop(1,'#c05a10');
    g.fillStyle=cg;g.beginPath();g.arc(0,0,6.4,0,TAU);g.fill();
  });
  SPR.bomber=sprite(46,(g)=>{
    halo(g,22,'rgb(255,210,62)',0.32);
    const rg=g.createRadialGradient(-4,-5,2,0,0,14);
    rg.addColorStop(0,'#fff0a0');rg.addColorStop(0.6,'#f0a818');rg.addColorStop(1,'#8a5200');
    g.fillStyle=rg;g.strokeStyle='#4a2c00';g.lineWidth=1.6;
    g.beginPath();g.arc(0,1,13,0,TAU);g.fill();g.stroke();
    g.strokeStyle='rgba(74,44,0,.8)';g.lineWidth=2.4;
    g.beginPath();g.arc(0,1,13,0.15*Math.PI,0.85*Math.PI);g.stroke();
    g.strokeStyle='#6b4a1a';g.lineWidth=2;
    g.beginPath();g.moveTo(0,-11);g.quadraticCurveTo(4,-16,2,-19);g.stroke();
    g.fillStyle='#ffef9a';g.beginPath();g.arc(2,-19,2.4,0,TAU);g.fill();
    g.fillStyle='#241500';g.beginPath();g.arc(-4,-1,2,0,TAU);g.arc(4,-1,2,0,TAU);g.fill();
  });
  SPR.sniper=sprite(52,(g)=>{
    halo(g,25,'rgb(255,95,208)',0.3);
    const bg=g.createLinearGradient(0,-8,0,8);
    bg.addColorStop(0,'#ff9ae4');bg.addColorStop(0.5,'#c02090');bg.addColorStop(1,'#601048');
    g.fillStyle=bg;g.strokeStyle='#38082a';g.lineWidth=1.5;
    g.beginPath();g.arc(-4,0,9.5,0,TAU);g.fill();g.stroke();
    g.fillStyle='#e050b8';g.fillRect(2,-2.6,17,5.2);g.strokeRect(2,-2.6,17,5.2);
    g.fillStyle='#ffd8f2';g.fillRect(15,-1.4,5,2.8);
    const cg=g.createRadialGradient(-4,0,0.5,-4,0,4.5);
    cg.addColorStop(0,'#ffffff');cg.addColorStop(1,'#ff40c0');
    g.fillStyle=cg;g.beginPath();g.arc(-4,0,4,0,TAU);g.fill();
  });
  SPR.wisp=sprite(42,(g)=>{
    halo(g,20,'rgb(159,216,255)',0.35);
    const bg=g.createLinearGradient(10,0,-14,0);
    bg.addColorStop(0,'rgba(225,245,255,.95)');bg.addColorStop(0.6,'rgba(120,190,250,.75)');bg.addColorStop(1,'rgba(70,130,220,.15)');
    g.fillStyle=bg;
    g.beginPath();g.arc(3,0,9,Math.PI*0.5,Math.PI*1.5);
    g.quadraticCurveTo(-8,-6,-14,-3);g.quadraticCurveTo(-9,0,-14,3);g.quadraticCurveTo(-8,6,3,9);
    g.closePath();g.fill();
    g.fillStyle='#0a2038';g.beginPath();g.arc(6,-3,1.8,0,TAU);g.arc(6,3,1.8,0,TAU);g.fill();
  });
  SPR.boss=sprite(124,(g)=>{
    halo(g,60,'rgb(255,51,102)',0.4);
    const rg=g.createRadialGradient(-8,-8,4,0,0,38);
    rg.addColorStop(0,'#ff8ab0');rg.addColorStop(0.6,'#d01850');rg.addColorStop(1,'#600820');
    g.fillStyle=rg;g.strokeStyle='#38040f';g.lineWidth=2.5;
    g.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU;g[i?'lineTo':'moveTo'](Math.cos(a)*36,Math.sin(a)*36);}g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(255,180,205,.4)';g.lineWidth=1.5;
    g.beginPath();for(let i=0;i<6;i++){const a=i/6*TAU+TAU/12;g[i?'lineTo':'moveTo'](Math.cos(a)*24,Math.sin(a)*24);}g.closePath();g.stroke();
    g.fillStyle='#fff';g.beginPath();g.arc(0,0,11,0,TAU);g.fill();
    g.fillStyle='#2a0210';g.beginPath();g.arc(0,0,5.5,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(-2,-2,1.8,0,TAU);g.fill();
  });
  SPR.gem=sprite(24,(g)=>{
    halo(g,11,'rgb(85,204,255)',0.4);
    const bg=g.createLinearGradient(-5,-8,5,8);
    bg.addColorStop(0,'#d8f8ff');bg.addColorStop(0.5,'#38b8f0');bg.addColorStop(1,'#1060a8');
    g.fillStyle=bg;g.strokeStyle='rgba(220,250,255,.8)';g.lineWidth=1;
    g.beginPath();g.moveTo(0,-8);g.lineTo(5.5,-2);g.lineTo(3,7);g.lineTo(-3,7);g.lineTo(-5.5,-2);g.closePath();g.fill();g.stroke();
    g.strokeStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(0,-8);g.lineTo(0,7);g.moveTo(-5.5,-2);g.lineTo(5.5,-2);g.stroke();
  });
  SPR.potion=sprite(30,(g)=>{
    halo(g,14,'rgb(63,191,95)',0.4);
    g.fillStyle='#8a5a2a';g.fillRect(-2.5,-12,5,4);
    g.fillStyle='rgba(200,230,255,.35)';g.strokeStyle='rgba(220,245,255,.6)';g.lineWidth=1;
    g.beginPath();g.moveTo(-2.5,-8);g.lineTo(-2.5,-4);g.arc(0,2,7.5,Math.PI*1.25,Math.PI*1.75,true);
    g.closePath();
    g.beginPath();g.arc(0,2,7.5,0,TAU);g.fill();g.stroke();
    g.fillRect(-2.5,-9,5,5);g.strokeRect(-2.5,-9,5,5);
    const lg=g.createRadialGradient(-2,0,1,0,2,7);
    lg.addColorStop(0,'#b8ffc8');lg.addColorStop(1,'#1f9a44');
    g.fillStyle=lg;g.beginPath();g.arc(0,2.5,6,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(-2,0,1.4,0,TAU);g.arc(2,4,1,0,TAU);g.fill();
  });
  SPR.orb=sprite(22,(g)=>{
    halo(g,10,'rgb(143,231,255)',0.5);
    const rg=g.createRadialGradient(-1,-1,0.5,0,0,6);
    rg.addColorStop(0,'#ffffff');rg.addColorStop(1,'#3fb8e8');
    g.fillStyle=rg;g.beginPath();g.arc(0,0,6,0,TAU);g.fill();
  });
  SPR.bullet=sprite(22,(g)=>{
    halo(g,10,'rgb(255,224,102)',0.5);
    const rg=g.createRadialGradient(0,0,0.5,0,0,4.5);
    rg.addColorStop(0,'#fffbe0');rg.addColorStop(1,'#f0b820');
    g.fillStyle=rg;g.beginPath();g.arc(0,0,4.5,0,TAU);g.fill();
  });
  SPR.ebullet=sprite(22,(g)=>{
    halo(g,10,'rgb(238,102,255)',0.5);
    const rg=g.createRadialGradient(0,0,0.5,0,0,5);
    rg.addColorStop(0,'#ffffff');rg.addColorStop(1,'#c020e0');
    g.fillStyle=rg;g.beginPath();g.arc(0,0,5,0,TAU);g.fill();
  });
  SPR.snipbullet=sprite(20,(g)=>{
    halo(g,9,'rgb(255,95,208)',0.55);
    g.fillStyle='#ffd8f2';g.beginPath();g.ellipse(0,0,6,2.6,0,0,TAU);g.fill();
    g.fillStyle='#ff5fd0';g.beginPath();g.ellipse(-2,0,4,1.6,0,0,TAU);g.fill();
  });
}
function obstacleSprite(r){
  const s=Math.ceil(r*2+18);
  return sprite(s,(g)=>{
    const rg=g.createRadialGradient(-r*0.35,-r*0.35,r*0.1,0,0,r);
    rg.addColorStop(0,'#4c4c72');rg.addColorStop(0.7,'#2a2a44');rg.addColorStop(1,'#15152a');
    g.fillStyle=rg;g.strokeStyle='rgba(130,150,230,.35)';g.lineWidth=2;
    g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.stroke();
    g.fillStyle='rgba(10,10,22,.5)';
    for(let i=0;i<3;i++){const a=rand(0,TAU),d=rand(r*0.2,r*0.6),cr=rand(r*0.12,r*0.24);
      g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,cr,0,TAU);g.fill();}
    g.strokeStyle='rgba(190,205,255,.28)';g.lineWidth=1.5;
    g.beginPath();g.arc(0,0,r*0.82,Math.PI*1.05,Math.PI*1.55);g.stroke();
    g.strokeStyle='rgba(120,200,255,.22)';g.lineWidth=1;g.setLineDash([4,7]);
    g.beginPath();g.arc(0,0,r+4,0,TAU);g.stroke();g.setLineDash([]);
  });
}
/* estrelas / vinheta */
let stars1,stars2,vign;
function buildStarLayer(n,maxR){
  const c=mkCanvas(512,512),g=c.getContext('2d');
  for(let i=0;i<n;i++){
    const s=Math.random();
    g.fillStyle='rgba('+(180+s*75|0)+','+(190+s*60|0)+',255,'+rand(0.15,0.85)+')';
    const r=s<0.85?1:maxR;
    g.fillRect(rand(0,512),rand(0,512),r,r);
  }
  return c;
}
function buildVign(){
  vign=mkCanvas(W,H);const v=vign.getContext('2d');
  const g=v.createRadialGradient(W/2,H/2,H*0.42,W/2,H/2,H*0.9);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.62)');
  v.fillStyle=g;v.fillRect(0,0,W,H);
}

/* ---------- TEMAS / FUNDO ---------- */
const THEMES=[
  {base:'#0b0b16',neb:[[30,20,70],[15,40,80],[50,15,60]],grid:'rgba(95,105,175,.10)',accent:'#5a6ab0'},
  {base:'#0e0a18',neb:[[60,15,75],[35,10,85],[85,20,60]],grid:'rgba(145,95,195,.10)',accent:'#8a5ac0'},
  {base:'#081416',neb:[[15,60,60],[10,45,75],[20,75,55]],grid:'rgba(75,165,155,.10)',accent:'#3f9f96'},
  {base:'#140f08',neb:[[75,45,12],[65,22,32],[85,60,15]],grid:'rgba(195,145,75,.10)',accent:'#b08040'},
];
const BOSS_THEME={base:'#150810',neb:[[75,10,28],[55,8,38],[85,15,22]],grid:'rgba(200,70,110,.10)',accent:'#b04060'};
function themeFor(){
  if(mode==='campaign')return floorNum%3===0?BOSS_THEME:THEMES[(floorNum-1)%THEMES.length];
  return THEMES[Math.floor(infTime/120)%THEMES.length];
}
let worldBG=null,theme=THEMES[0];
function renderWorldBG(){
  theme=themeFor();
  worldBG=mkCanvas(world.w,world.h);
  const b=worldBG.getContext('2d');
  for(let i=0;i<7;i++){
    const gx=rand(0,world.w),gy=rand(0,world.h),gr=rand(150,340);
    const h=theme.neb[i%3];
    const g=b.createRadialGradient(gx,gy,0,gx,gy,gr);
    g.addColorStop(0,'rgba('+h[0]+','+h[1]+','+h[2]+',.34)');g.addColorStop(1,'rgba(0,0,0,0)');
    b.fillStyle=g;b.fillRect(gx-gr,gy-gr,gr*2,gr*2);
  }
  b.strokeStyle=theme.grid;b.lineWidth=1;
  for(let x=0;x<=world.w;x+=48){b.beginPath();b.moveTo(x,0);b.lineTo(x,world.h);b.stroke();}
  for(let y=0;y<=world.h;y+=48){b.beginPath();b.moveTo(0,y);b.lineTo(world.w,y);b.stroke();}
  b.fillStyle=theme.accent;
  for(let i=0;i<Math.floor(world.w*world.h/42000);i++){
    b.globalAlpha=rand(0.06,0.2);
    b.fillRect(rand(0,world.w),rand(0,world.h),rand(1,3),rand(1,3));
  }
  b.globalAlpha=1;
}
