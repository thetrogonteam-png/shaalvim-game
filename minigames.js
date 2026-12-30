// The 39 melachos games and the workshop games, carried over from the 2D game.
// Fingers are turned into the mouse events the games listen for, so dragging works on phones.
// small print is enlarged and brightened so it can be read on a phone
function readable(k){const f=k.fillText.bind(k);k.fillText=(t,x,y,w)=>{const o=k.font,q=k.fillStyle,m=/(\d+(?:\.\d+)?)px/.exec(o),z=m?+m[1]:20;t=String(t);if(z<17&&!/\p{Extended_Pictographic}/u.test(t.slice(0,2))){k.font=o.replace(m[0],(t.length<3?z*1.25:Math.min(19,z*1.75))+'px');const r=/^rgba\((.+), ?([\d.]+)\)$/.exec(q);if(r&&+r[2]>.15)k.fillStyle=`rgb(${r[1]})`;f(t,x,y,Math.min(w||999,k.canvas.width-24))}else f(t,x,y,w||undefined);k.font=o;k.fillStyle=q}}
function touchable(c){if(c._t)return;c._t=1;readable(c.getContext('2d'));c.style.touchAction='none';const fire=(n,e)=>c.dispatchEvent(new MouseEvent(n,{clientX:e.clientX,clientY:e.clientY,bubbles:false}));
 c.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse')return;e.preventDefault();c.setPointerCapture(e.pointerId);fire('mousemove',e);fire('mousedown',e)});
 c.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')fire('mousemove',e)});
 for(const n of['pointerup','pointercancel'])c.addEventListener(n,e=>{if(e.pointerType!='mouse'){fire('mouseup',e);fire('mouseleave',e)}})}
function letterPad(letters,cb){const p=document.getElementById('mg-pad');if(!p)return;p.innerHTML='';p.hidden=false;for(const l of letters){const b=document.createElement('button');b.textContent=l;b.onclick=()=>cb(l);p.append(b)}}
export function runMiniGame(m,G,addXP){
  const canvas=document.getElementById('mg-c');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');touchable(canvas);
  const W=canvas.width, H=canvas.height;
  const status=()=>document.getElementById('mg-status');
  const setStatus=(t)=>{const s=status();if(s)s.textContent=t;};
  // Dispatch by game type
  const games={
    plant:gPlant, plow:gPlow, reap:gReap, gather:gGather, thresh:gThresh,
    winnow:gWinnow, sort:gSort, grind:gGrind, sift:gSift, knead:gKnead,
    bake:gBake, shear:gShear, wash:gWash, comb:gComb, dye:gDye,
    spin:gSpin, warp:gWarp, heddle:gHeddle, weave:gWeave,
    quiz:gQuiz, sew:gSew, trap:gTrap, build:gBuild, demolish:gDemolish,
    extinguish:gExt, kindle:gKindle, hammer:gHammer, carry:gCarry, write:gWrite,
  };
  const fn = games[m.game.type] || gClickTargets;
  fn(ctx, W, H, canvas, m, setStatus);

  // ============ HELPERS ============
  function rand(a,b){return a+Math.random()*(b-a);}
  function mouseXY(e){
    const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*W/r.width, y:(e.clientY-r.top)*H/r.height};
  }
  function endGame(score, ctx, label){
    if(!canvas.isConnected)return;
    addXP(Math.max(1,score*2));if(score>0)G.melLearned[m.id]=true;
    ctx.fillStyle='rgba(0,0,0,0.78)';ctx.fillRect(W/4,H/3,W/2,H/3);
    ctx.fillStyle='#c9a84c';ctx.font='bold 16px Rubik,Arial,sans-serif';ctx.textAlign='center';
    ctx.fillText('Score: '+score,W/2,H/2);
    ctx.font='11px Rubik,Arial,sans-serif';
    ctx.fillText('+'+Math.max(1,score*2)+' XP',W/2,H/2+20);
    ctx.textAlign='left';
    setStatus((label||'Finished!')+' Score: '+score+' · +'+Math.max(1,score*2)+' XP');
  }

  // ============ DEFAULT (click-targets) ============
  function gClickTargets(ctx,W,H,c,m,ss){
    let score=0, timer=20, items=[], running=true;
    const goodIcons=[m.ic,'🌾','🍎','🫐','🍇'];
    const badIcons=['🪨','🍂','💀','⚠️'];
    function spawn(){
      items=[];const n=8;
      for(let i=0;i<n;i++){
        const good=Math.random()>0.4;
        items.push({x:rand(30,W-30),y:rand(30,H-50),r:20,clicked:false,good,
          icon:good?goodIcons[Math.floor(Math.random()*goodIcons.length)]:badIcons[Math.floor(Math.random()*badIcons.length)]});
      }
    }
    function draw(){
      ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle=timer>10?'#3dba4e':'#e05a30';ctx.fillRect(10,8,(W-20)*(timer/20),12);
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Score '+score+' · '+timer+'s',W/2,H-10);ctx.textAlign='left';
      items.forEach(it=>{
        if(it.clicked)return;
        ctx.font='32px sans-serif';ctx.textAlign='center';
        ctx.fillText(it.icon,it.x,it.y);ctx.textAlign='left';
      });
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      items.forEach(it=>{
        if(!it.clicked && Math.hypot(p.x-it.x,p.y-it.y)<it.r+8){
          it.clicked=true;
          if(it.good)score++;else{score=Math.max(0,score-1);timer=Math.max(1,timer-2);}
        }
      });
      if(items.every(x=>x.clicked))spawn();
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ PLANT ============
  function gPlant(ctx,W,H,c,m,ss){
    let score=0,timer=25,running=true,plots=[];
    function spawn(){plots=[];for(let i=0;i<10;i++){
      plots.push({x:rand(40,W-40),y:rand(40,H-40),r:22,fertile:Math.random()>0.4,planted:false});
    }}
    function draw(){
      ctx.fillStyle='#3a4a18';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/25),12);
      plots.forEach(p=>{
        ctx.fillStyle=p.fertile?'#4a2a0a':'#888';
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
        if(p.planted){ctx.font='28px sans-serif';ctx.textAlign='center';ctx.fillText('🌱',p.x,p.y+8);ctx.textAlign='left';}
      });
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Planted: '+score+' · '+timer+'s – tap DARK soil only',W/2,H-10);ctx.textAlign='left';
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      plots.forEach(pl=>{
        if(!pl.planted&&Math.hypot(p.x-pl.x,p.y-pl.y)<pl.r){
          if(pl.fertile){pl.planted=true;score++;}
          else{score=Math.max(0,score-1);timer=Math.max(1,timer-2);}
        }
      });
      if(plots.every(x=>x.planted||!x.fertile))spawn();
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ PLOW (drag) ============
  function gPlow(ctx,W,H,c,m,ss){
    const rows=5;
    const rowH=(H-40)/rows;
    const rowProgress=new Array(rows).fill(0); // 0..1
    let running=true, timer=30, dragging=false, lastX=0, lastY=0;
    function draw(){
      ctx.fillStyle='#6a4a28';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/30),12);
      for(let r=0;r<rows;r++){
        const y=30+r*rowH;
        ctx.fillStyle='#4a2a10';ctx.fillRect(20,y+8,W-40,rowH-16);
        ctx.fillStyle='#7a5a30';ctx.fillRect(20,y+8,(W-40)*rowProgress[r],rowH-16);
        ctx.strokeStyle='#3a1a08';ctx.lineWidth=1;ctx.strokeRect(20,y+8,W-40,rowH-16);
      }
      const total=rowProgress.reduce((a,b)=>a+b,0)/rows;
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Plowed '+Math.round(total*100)+'% · '+timer+'s – drag across each row',W/2,H-10);ctx.textAlign='left';
    }
    draw();
    c.onmousedown=(e)=>{if(!running)return;dragging=true;const p=mouseXY(e);lastX=p.x;lastY=p.y;};
    c.onmouseup=()=>{dragging=false;};
    c.onmouseleave=()=>{dragging=false;};
    c.onmousemove=(e)=>{if(!running||!dragging)return;
      const p=mouseXY(e);
      const r=Math.floor((p.y-30)/rowH);
      if(r>=0&&r<rows){
        const dx=Math.abs(p.x-lastX);
        rowProgress[r]=Math.min(1,rowProgress[r]+dx/(W-40));
      }
      lastX=p.x;lastY=p.y;draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      const total=rowProgress.reduce((a,b)=>a+b,0)/rows;
      if(total>=0.95||timer<=0){running=false;clearInterval(tick);endGame(Math.round(total*20),ctx);}
      else draw();
    },1000);
  }

  // ============ REAP ============
  function gReap(ctx,W,H,c,m,ss){
    let score=0,timer=25,running=true,stalks=[];
    function spawn(){stalks=[];for(let i=0;i<14;i++){
      stalks.push({x:rand(30,W-30),y:rand(40,H-40),r:22,ripe:Math.random()>0.45,cut:false});
    }}
    function draw(){
      ctx.fillStyle='#5a7028';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/25),12);
      stalks.forEach(s=>{if(s.cut)return;
        ctx.font='30px sans-serif';ctx.textAlign='center';
        ctx.fillText(s.ripe?'🌾':'🌱',s.x,s.y);ctx.textAlign='left';
      });
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Reaped '+score+' · '+timer+'s – golden 🌾 only!',W/2,H-10);ctx.textAlign='left';
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      stalks.forEach(s=>{
        if(!s.cut&&Math.hypot(p.x-s.x,p.y-s.y)<s.r+5){
          s.cut=true;
          if(s.ripe)score++;else{score=Math.max(0,score-2);timer=Math.max(1,timer-2);}
        }
      });
      if(stalks.every(x=>x.cut))spawn();
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ GATHER ============
  function gGather(ctx,W,H,c,m,ss){
    let score=0,timer=30,running=true,sheaves=[],held=0;
    const basket={x:W/2,y:H-50,r:30};
    function spawn(){sheaves=[];for(let i=0;i<12;i++){
      sheaves.push({x:rand(30,W-30),y:rand(40,H-100),r:18,picked:false});
    }}
    function draw(){
      ctx.fillStyle='#3a4818';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/30),12);
      sheaves.forEach(s=>{if(s.picked)return;
        ctx.font='28px sans-serif';ctx.textAlign='center';ctx.fillText('🌾',s.x,s.y);ctx.textAlign='left';
      });
      // Basket
      ctx.fillStyle='#7a4a1a';ctx.beginPath();ctx.arc(basket.x,basket.y,basket.r,0,Math.PI*2);ctx.fill();
      ctx.font='30px sans-serif';ctx.textAlign='center';ctx.fillText('🧺',basket.x,basket.y+10);ctx.textAlign='left';
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Deposited '+score+' · Hand: '+held+' · '+timer+'s',W/2,H-10);ctx.textAlign='left';
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      if(Math.hypot(p.x-basket.x,p.y-basket.y)<basket.r){
        if(held>0){score+=held;held=0;}
      } else {
        sheaves.forEach(s=>{
          if(!s.picked&&Math.hypot(p.x-s.x,p.y-s.y)<s.r+5){
            s.picked=true;held++;
          }
        });
        if(sheaves.every(x=>x.picked))spawn();
      }
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ THRESH ============
  function gThresh(ctx,W,H,c,m,ss){
    let score=0,timer=25,running=true,bundles=[];
    function spawn(){bundles=[];for(let i=0;i<8;i++){
      bundles.push({x:rand(50,W-50),y:rand(50,H-60),r:25,hits:0,need:3});
    }}
    function draw(){
      ctx.fillStyle='#4a3a18';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/25),12);
      bundles.forEach(b=>{
        ctx.font='34px sans-serif';ctx.textAlign='center';
        ctx.fillText(b.hits>=b.need?'🌾':'🌿',b.x,b.y);
        if(b.hits<b.need){ctx.font='10px Rubik,Arial,sans-serif';ctx.fillStyle='#fff';ctx.fillText((b.need-b.hits)+'',b.x,b.y+22);}
        ctx.textAlign='left';
      });
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Threshed '+score+' · '+timer+'s – tap each bundle 3 times',W/2,H-10);ctx.textAlign='left';
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      bundles.forEach(b=>{
        if(b.hits<b.need&&Math.hypot(p.x-b.x,p.y-b.y)<b.r+5){
          b.hits++;if(b.hits>=b.need)score++;
        }
      });
      if(bundles.every(x=>x.hits>=x.need))spawn();
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ WINNOW (hold to blow) ============
  function gWinnow(ctx,W,H,c,m,ss){
    let score=0,timer=20,running=true,blowing=false;
    const grains=[];
    for(let i=0;i<40;i++){
      grains.push({x:rand(W*0.3,W*0.7),y:rand(40,H-60),
        kind:Math.random()>0.5?'grain':'chaff',vy:0,gone:false,settled:false});
    }
    function draw(){
      ctx.fillStyle='#4a3a18';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/20),12);
      // Wind effect
      if(blowing){
        ctx.fillStyle='rgba(180,220,255,0.3)';
        for(let i=0;i<6;i++){
          const wy=rand(40,H-40);
          ctx.fillRect(0,wy,W,2);
        }
      }
      grains.forEach(g=>{if(g.gone)return;
        ctx.fillStyle=g.kind==='grain'?'#e8c850':'#aa8855';
        ctx.beginPath();ctx.arc(g.x,g.y,g.kind==='grain'?5:3,0,Math.PI*2);ctx.fill();
      });
      // Ground
      ctx.fillStyle='#6a4a20';ctx.fillRect(0,H-25,W,25);
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Grain saved: '+score+' · '+timer+'s – HOLD to blow!',W/2,H-8);ctx.textAlign='left';
    }
    draw();
    c.onmousedown=()=>{blowing=true;};
    c.onmouseup=()=>{blowing=false;};
    c.onmouseleave=()=>{blowing=false;};
    const phys=setInterval(()=>{if(!running)return;
      grains.forEach(g=>{if(g.gone||g.settled)return;
        if(blowing){
          // Chaff blown right, grain barely moves
          if(g.kind==='chaff'){g.x+=4;g.y-=1;}
          else{g.x+=0.2;g.vy+=0.15;g.y+=g.vy;}
        } else {
          g.vy+=0.2;g.y+=g.vy;
        }
        if(g.y>H-30&&g.kind==='grain'){g.settled=true;g.y=H-30;score++;}
        if(g.x>W){g.gone=true;}
      });
      draw();
    },50);
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);clearInterval(phys);endGame(score,ctx);}
    },1000);
  }

  // ============ SORT (good vs bad – themed) ============
  function gSort(ctx,W,H,c,m,ss){
    gClickTargets(ctx,W,H,c,m,ss);
  }

  // ============ GRIND (hold + release in zone) ============
  function gGrind(ctx,W,H,c,m,ss){
    let score=0,attempts=5,running=true,gauge=0,growing=false,direction=1;
    const zone={lo:0.4,hi:0.7};
    function draw(){
      ctx.fillStyle='#2a1808';ctx.fillRect(0,0,W,H);
      const bx=W/2-160, by=H/2-20, bw=320, bh=40;
      ctx.fillStyle='#1a0f04';ctx.fillRect(bx,by,bw,bh);
      ctx.fillStyle='#3dba4e';ctx.fillRect(bx+bw*zone.lo,by,bw*(zone.hi-zone.lo),bh);
      ctx.fillStyle='#c9a84c';ctx.fillRect(bx+bw*gauge-3,by-6,6,bh+12);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Attempts: '+attempts+' · Score: '+score,W/2,H/2-40);
      ctx.fillText('TAP and HOLD to grind – RELEASE in the GREEN zone',W/2,H-15);
      ctx.textAlign='left';
    }
    draw();
    c.onmousedown=()=>{growing=true;};
    c.onmouseup=()=>{
      if(!growing||!running)return;growing=false;
      if(gauge>=zone.lo&&gauge<=zone.hi){score++;}
      gauge=0;attempts--;
      if(attempts<=0){running=false;endGame(score,ctx,'Grinding done!');}
      else draw();
    };
    const phys=setInterval(()=>{if(!running)return;
      if(growing){gauge+=0.02*direction;if(gauge>=1){gauge=1;direction=-1;}if(gauge<=0){gauge=0;direction=1;}}
      draw();
    },40);
  }

  // ============ SIFT (tap rapidly) ============
  function gSift(ctx,W,H,c,m,ss){
    let score=0,timer=15,running=true,sifted=0,goal=30,lastClick=0;
    function draw(){
      ctx.fillStyle='#3a2a18';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/15),12);
      // Sieve
      ctx.fillStyle='#7a5a30';ctx.fillRect(W/2-100,H/2-40,200,15);
      ctx.fillStyle='#1a0a02';
      for(let i=0;i<10;i++){ctx.fillRect(W/2-95+i*20,H/2-38,3,11);}
      // Lumps on top
      ctx.fillStyle='#aaa';
      for(let i=0;i<Math.max(0,5-Math.floor(sifted/8));i++){
        ctx.beginPath();ctx.arc(W/2-60+i*30,H/2-50,8,0,Math.PI*2);ctx.fill();
      }
      // Flour pile
      ctx.fillStyle='#f0e0c0';
      const ph=Math.min(80,sifted*3);
      ctx.beginPath();
      ctx.moveTo(W/2-90,H-30);ctx.lineTo(W/2,H-30-ph);ctx.lineTo(W/2+90,H-30);ctx.closePath();ctx.fill();
      ctx.fillStyle='#c9a84c';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Sifted: '+sifted+'/'+goal+' · '+timer+'s – TAP RAPIDLY',W/2,H-10);ctx.textAlign='left';
    }
    draw();
    c.onclick=()=>{if(!running)return;
      const now=Date.now();
      if(now-lastClick<400){sifted+=2;}else{sifted++;}
      lastClick=now;score=sifted;
      if(sifted>=goal){running=false;endGame(Math.round(score*1.5),ctx,'Sifted perfectly!');}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ KNEAD (rhythm) ============
  function gKnead(ctx,W,H,c,m,ss){
    let score=0,beats=0,running=true,beatPhase=0;
    const beatMs=1000;let beatStart=Date.now();
    let lastClick=0,goalBeats=12;
    function draw(){
      beatPhase=((Date.now()-beatStart)%beatMs)/beatMs;
      ctx.fillStyle='#3a2a14';ctx.fillRect(0,0,W,H);
      // Dough
      const pulse=1+Math.sin(beatPhase*Math.PI*2)*0.05;
      ctx.fillStyle='#e8c890';
      ctx.beginPath();ctx.ellipse(W/2,H/2,80*pulse,55*pulse,0,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#c9a060';
      for(let i=0;i<8;i++){const a=i*Math.PI/4;
        ctx.beginPath();ctx.arc(W/2+Math.cos(a)*40,H/2+Math.sin(a)*25,5,0,Math.PI*2);ctx.fill();
      }
      // Beat indicator
      const bw=W-60;
      ctx.fillStyle='#1a1008';ctx.fillRect(30,H-40,bw,18);
      ctx.fillStyle='#3dba4e';ctx.fillRect(30+bw*0.4,H-40,bw*0.2,18);
      ctx.fillStyle='#c9a84c';ctx.fillRect(30+bw*beatPhase-3,H-44,6,26);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Hits: '+score+'/'+goalBeats+' – tap when marker is in GREEN',W/2,30);
      ctx.textAlign='left';
    }
    c.onclick=()=>{if(!running)return;
      if(beatPhase>=0.4&&beatPhase<=0.6){score++;}
      else{score=Math.max(0,score-1);}
      if(score>=goalBeats){running=false;endGame(score*2,ctx,'Perfect dough!');return;}
      draw();
    };
    const loop=setInterval(()=>{if(!running){clearInterval(loop);return;}draw();},40);
  }

  // ============ BAKE (keep meter in zone) ============
  function gBake(ctx,W,H,c,m,ss){
    let temp=0.5,target={lo:0.45,hi:0.6};
    let score=0,timer=20,running=true,heating=false,cooling=false;
    function draw(){
      ctx.fillStyle='#1a0808';ctx.fillRect(0,0,W,H);
      // Oven body
      ctx.fillStyle='#3a1a08';ctx.fillRect(W/2-130,40,260,H-100);
      // Temperature gauge
      const gx=W/2-100,gy=70,gw=200,gh=H-180;
      ctx.fillStyle='#0a0500';ctx.fillRect(gx,gy,gw,gh);
      ctx.fillStyle='#3dba4e';ctx.fillRect(gx,gy+gh*(1-target.hi),gw,gh*(target.hi-target.lo));
      const needleY=gy+gh*(1-temp);
      ctx.fillStyle='#ff8800';ctx.fillRect(gx-8,needleY-2,gw+16,4);
      // Flames at bottom if heating
      if(heating){ctx.font='28px sans-serif';ctx.textAlign='center';
        ctx.fillText('🔥 🔥 🔥',W/2,H-35);ctx.textAlign='left';}
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Score: '+score+' · '+timer+'s',W/2,25);
      ctx.fillText('Tap UPPER half = heat · LOWER half = cool',W/2,H-12);
      ctx.textAlign='left';
    }
    draw();
    c.onmousedown=(e)=>{const p=mouseXY(e);if(p.y<H/2)heating=true;else cooling=true;};
    c.onmouseup=()=>{heating=false;cooling=false;};
    c.onmouseleave=()=>{heating=false;cooling=false;};
    const phys=setInterval(()=>{if(!running)return;
      if(heating)temp=Math.min(1,temp+0.03);
      else if(cooling)temp=Math.max(0,temp-0.04);
      else temp=Math.max(0,temp-0.005);
      if(temp>=target.lo&&temp<=target.hi)score++;
      draw();
    },100);
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);clearInterval(phys);endGame(Math.round(score/5),ctx);}
    },1000);
  }

  // ============ SHEAR ============
  function gShear(ctx,W,H,c,m,ss){
    let score=0,timer=20,running=true,patches=[];
    function spawn(){patches=[];const cx=W/2,cy=H/2;
      // Sheep body
      for(let i=0;i<14;i++){
        const a=Math.random()*Math.PI*2,r=rand(20,90);
        const size=Math.random()>0.55?28:14; // overgrown vs trimmed
        patches.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r*0.6,size,cut:false});
      }
    }
    function draw(){
      ctx.fillStyle='#5a8048';ctx.fillRect(0,0,W,H);
      // Sheep body outline
      ctx.fillStyle='#d8c8a8';
      ctx.beginPath();ctx.ellipse(W/2,H/2,120,75,0,0,Math.PI*2);ctx.fill();
      // Head
      ctx.fillStyle='#8a6a40';
      ctx.beginPath();ctx.arc(W/2+115,H/2-15,22,0,Math.PI*2);ctx.fill();
      patches.forEach(p=>{if(p.cut)return;
        ctx.fillStyle=p.size>20?'#fff':'#dcd2c0';
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
      });
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/20),12);
      ctx.fillStyle='#c9a84c';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Sheared: '+score+' · '+timer+'s – only LARGE puffs!',W/2,H-10);ctx.textAlign='left';
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      patches.forEach(pa=>{
        if(!pa.cut&&Math.hypot(p.x-pa.x,p.y-pa.y)<pa.size){
          pa.cut=true;
          if(pa.size>20)score++;else{score=Math.max(0,score-1);timer=Math.max(1,timer-2);}
        }
      });
      if(patches.every(x=>x.cut))spawn();
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ WASH/SCRUB (drag to erase) ============
  function gWash(ctx,W,H,c,m,ss){
    let score=0,timer=20,running=true,dragging=false;
    const stains=[];
    for(let i=0;i<8;i++){
      stains.push({x:rand(60,W-60),y:rand(40,H-50),r:rand(15,30),cleanness:0});
    }
    function draw(){
      ctx.fillStyle='#f0e8d8';ctx.fillRect(0,0,W,H);
      stains.forEach(s=>{
        const a=1-s.cleanness;
        if(a<=0)return;
        ctx.fillStyle='rgba(80,40,20,'+a+')';
        ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
      });
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/20),12);
      const done=stains.filter(s=>s.cleanness>=1).length;
      ctx.fillStyle='#3a2018';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Cleaned: '+done+'/'+stains.length+' · '+timer+'s – drag over stains',W/2,H-10);ctx.textAlign='left';
    }
    draw();
    c.onmousedown=()=>{dragging=true;};
    c.onmouseup=()=>{dragging=false;};
    c.onmouseleave=()=>{dragging=false;};
    c.onmousemove=(e)=>{if(!running||!dragging)return;
      const p=mouseXY(e);
      stains.forEach(s=>{
        if(Math.hypot(p.x-s.x,p.y-s.y)<s.r+10){
          s.cleanness=Math.min(1,s.cleanness+0.04);
          if(s.cleanness>=1)score++;
        }
      });
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      const allDone=stains.every(s=>s.cleanness>=1);
      if(timer<=0||allDone){running=false;clearInterval(tick);endGame(score,ctx,allDone?'All clean!':'Time up');}else draw();
    },1000);
  }

  // ============ COMB ============
  function gComb(ctx,W,H,c,m,ss){gWash(ctx,W,H,c,m,ss);} // same drag mechanic, different theme

  // ============ DYE (color match) ============
  function gDye(ctx,W,H,c,m,ss){
    const target={r:Math.floor(rand(50,255)),g:Math.floor(rand(50,255)),b:Math.floor(rand(50,255))};
    let cur={r:128,g:128,b:128},running=true,attempts=12;
    function draw(){
      ctx.fillStyle='#1a0810';ctx.fillRect(0,0,W,H);
      // Target
      ctx.fillStyle='rgb('+target.r+','+target.g+','+target.b+')';
      ctx.fillRect(W/2-180,40,140,100);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 13px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('TARGET',W/2-110,160);
      // Current
      ctx.fillStyle='rgb('+cur.r+','+cur.g+','+cur.b+')';
      ctx.fillRect(W/2+40,40,140,100);
      ctx.fillText('YOURS',W/2+110,160);
      // Buttons
      const labels=['R+','R-','G+','G-','B+','B-'];
      const colors=['#e04040','#601010','#40c040','#106010','#4060e0','#102060'];
      labels.forEach((l,i)=>{
        const bx=20+i*((W-40)/6),by=H-80;
        ctx.fillStyle=colors[i];ctx.fillRect(bx,by,(W-40)/6-8,40);
        ctx.fillStyle='#fff';ctx.font='bold 14px sans-serif';ctx.textAlign='center';
        ctx.fillText(l,bx+(W-40)/12-4,by+25);
      });
      const dist=Math.abs(cur.r-target.r)+Math.abs(cur.g-target.g)+Math.abs(cur.b-target.b);
      ctx.fillStyle='#ffe5a0';ctx.font='12px Rubik,Arial,sans-serif';
      ctx.fillText('Distance: '+dist+' · Attempts left: '+attempts,W/2,H-25);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      if(p.y>H-80&&p.y<H-40){
        const i=Math.floor(p.x/((W-40)/6));
        const ch=['r','r','g','g','b','b'][i];
        const sign=i%2===0?15:-15;
        cur[ch]=Math.max(0,Math.min(255,cur[ch]+sign));
        attempts--;
        const dist=Math.abs(cur.r-target.r)+Math.abs(cur.g-target.g)+Math.abs(cur.b-target.b);
        if(dist<25){running=false;endGame(Math.max(1,attempts*2),ctx,'Color matched!');return;}
        if(attempts<=0){running=false;endGame(Math.max(0,30-Math.floor(dist/10)),ctx,'Out of attempts');return;}
      }
      draw();
    };
  }

  // ============ SPIN (tap at tempo) ============
  function gSpin(ctx,W,H,c,m,ss){
    let score=0,attempts=10,running=true,angle=0,targetMs=600,lastClick=0;
    function draw(){
      ctx.fillStyle='#2a1810';ctx.fillRect(0,0,W,H);
      ctx.save();ctx.translate(W/2,H/2);ctx.rotate(angle);
      ctx.fillStyle='#8a5a2a';ctx.beginPath();ctx.arc(0,0,80,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#c9a84c';
      for(let i=0;i<6;i++){ctx.fillRect(-3,-80,6,160);ctx.rotate(Math.PI/3);}
      ctx.restore();
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Tap every ~'+targetMs+'ms · Score: '+score+'/'+(score+attempts),W/2,30);
      ctx.fillText('Tap in steady rhythm to keep the wheel spinning',W/2,H-15);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=()=>{if(!running)return;
      const now=Date.now(),dt=now-lastClick;
      if(lastClick>0){
        if(Math.abs(dt-targetMs)<150)score++;
        else{score=Math.max(0,score-1);}
      }
      lastClick=now;attempts--;
      if(attempts<=0){running=false;endGame(score,ctx,'Spindle stopped');return;}
      draw();
    };
    const loop=setInterval(()=>{if(!running){clearInterval(loop);return;}angle+=0.05;draw();},40);
  }

  // ============ WARP (tap pegs in order) ============
  function gWarp(ctx,W,H,c,m,ss){
    let pegs=[],expected=1,score=0,running=true,timer=20;
    const N=10;
    for(let i=0;i<N;i++)pegs.push({x:40+i*((W-80)/(N-1)),y:H/2,num:i+1,done:false});
    function draw(){
      ctx.fillStyle='#3a2008';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#7a5028';ctx.fillRect(20,H/2-6,W-40,12);
      pegs.forEach(p=>{
        ctx.fillStyle=p.done?'#3dba4e':'#c9a84c';
        ctx.beginPath();ctx.arc(p.x,p.y,16,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#000';ctx.font='bold 13px Rubik,Arial,sans-serif';ctx.textAlign='center';
        ctx.fillText(p.num+'',p.x,p.y+5);
      });
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/20),12);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Next: peg '+expected+' · Score '+score+' · '+timer+'s',W/2,H-12);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      pegs.forEach(pg=>{
        if(!pg.done&&Math.hypot(p.x-pg.x,p.y-pg.y)<18){
          if(pg.num===expected){pg.done=true;expected++;score++;}
          else{score=Math.max(0,score-1);timer=Math.max(1,timer-2);}
        }
      });
      if(expected>N){running=false;endGame(score*2,ctx,'Loom warped!');return;}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ HEDDLE (match pairs) ============
  function gHeddle(ctx,W,H,c,m,ss){
    const colors=['#e04040','#40c040','#4070e0','#e0c040','#c040e0','#40c0c0'];
    let dots=[],first=null,score=0,timer=25,running=true;
    function spawn(){dots=[];const used=colors.slice(0,4);
      const all=[...used,...used].sort(()=>Math.random()-0.5);
      all.forEach((col,i)=>{
        dots.push({x:60+(i%4)*((W-120)/3),y:50+Math.floor(i/4)*((H-110)/1),col,matched:false});
      });
    }
    function draw(){
      ctx.fillStyle='#1a0810';ctx.fillRect(0,0,W,H);
      dots.forEach(d=>{
        if(d.matched){ctx.globalAlpha=0.3;}
        ctx.fillStyle=d.col;ctx.beginPath();ctx.arc(d.x,d.y,24,0,Math.PI*2);ctx.fill();
        if(d===first){ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();}
        ctx.globalAlpha=1;
      });
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/25),12);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Paired: '+score+' · '+timer+'s – match colors!',W/2,H-12);
      ctx.textAlign='left';
    }
    spawn();draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      const hit=dots.find(d=>!d.matched&&Math.hypot(p.x-d.x,p.y-d.y)<28);
      if(!hit)return;
      if(!first){first=hit;}
      else if(first===hit){first=null;}
      else if(first.col===hit.col){first.matched=true;hit.matched=true;score++;first=null;
        if(dots.every(x=>x.matched)){spawn();}
      } else {first=null;}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score*2,ctx);}else draw();},1000);
  }

  // ============ WEAVE (alternating pattern) ============
  function gWeave(ctx,W,H,c,m,ss){
    const rows=5,cols=10;
    let grid=[];for(let r=0;r<rows;r++){grid.push(new Array(cols).fill(0));}
    let nextRow=0,nextPattern=0,score=0,timer=30,running=true;
    function expected(r,c){return (r+c)%2===nextPattern?1:0;}
    function draw(){
      ctx.fillStyle='#2a1808';ctx.fillRect(0,0,W,H);
      const cw=(W-60)/cols, ch=(H-80)/rows;
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
        const x=30+c*cw, y=30+r*ch;
        ctx.fillStyle=grid[r][c]===0?'#5a3a18':(grid[r][c]===1?'#d8c890':'#c04040');
        ctx.fillRect(x,y,cw-3,ch-3);
      }
      // Highlight current row
      const cy=30+nextRow*ch;
      ctx.strokeStyle='#c9a84c';ctx.lineWidth=2;ctx.strokeRect(28,cy-2,W-56,ch);
      ctx.fillStyle='#1a1008';ctx.fillRect(10,H-25,W-20,10);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,H-25,(W-20)*(timer/30),10);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Row '+(nextRow+1)+' – tap '+(nextPattern===0?'A,C,E... (even cols)':'B,D,F... (odd cols)')+' · '+timer+'s',W/2,H-10);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      const cw=(W-60)/cols, ch=(H-80)/rows;
      const r=Math.floor((p.y-30)/ch), col=Math.floor((p.x-30)/cw);
      if(r!==nextRow||r<0||r>=rows||col<0||col>=cols||grid[r][col]!==0)return;
      if(expected(r,col)===1){grid[r][col]=1;score++;
        // check row complete
        const done=grid[r].every((v,i)=>expected(r,i)===0||v===1);
        if(done){nextRow++;nextPattern=1-nextPattern;
          if(nextRow>=rows){running=false;endGame(score*2,ctx,'Cloth woven!');return;}
        }
      } else {grid[r][col]=2;score=Math.max(0,score-1);timer=Math.max(1,timer-2);}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ QUIZ (yes/no) ============
  function gQuiz(ctx,W,H,c,m,ss){
    const questions=[
      {q:'Tying a permanent knot like a fisherman\'s knot',a:0},
      {q:'Slipknot on a shoelace (you\'ll untie tonight)',a:1},
      {q:'Knot to fasten an item permanently to your belt',a:0},
      {q:'Tying a temporary bow',a:1},
      {q:'Master craftsman\'s knot on a permanent rope',a:0},
      {q:'A bow tied for the meal',a:1},
      {q:'Tying tzitzit strings (skilled, permanent)',a:0},
      {q:'Loop on a bag tie for tonight only',a:1},
    ];
    let i=0,score=0,running=true;
    function draw(){
      ctx.fillStyle='#1a0810';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 14px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Question '+(i+1)+'/'+questions.length,W/2,40);
      ctx.font='15px Crimson Text,serif';
      const words=questions[i].q.split(' ');let line='',y=80;
      words.forEach(w=>{
        if((line+' '+w).length>50){ctx.fillText(line,W/2,y);y+=20;line=w;}
        else line=line?line+' '+w:w;
      });
      ctx.fillText(line,W/2,y);
      // Buttons
      ctx.fillStyle='#c04040';ctx.fillRect(W/2-150,H-70,130,40);
      ctx.fillStyle='#40c040';ctx.fillRect(W/2+20,H-70,130,40);
      ctx.fillStyle='#fff';ctx.font='bold 13px Rubik,Arial,sans-serif';
      ctx.fillText('Permanent',W/2-85,H-45);
      ctx.fillText('Temporary',W/2+85,H-45);
      ctx.fillStyle='#ffe5a0';ctx.font='11px Rubik,Arial,sans-serif';
      ctx.fillText('Score: '+score+' / '+questions.length,W/2,H-12);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      if(p.y<H-70||p.y>H-30)return;
      const choice=p.x<W/2?0:1;
      if(choice===questions[i].a)score++;
      i++;
      if(i>=questions.length){running=false;endGame(score*3,ctx,'Quiz complete!');return;}
      draw();
    };
  }

  // ============ SEW (tap dots in order) ============
  function gSew(ctx,W,H,c,m,ss){
    let dots=[],next=0,score=0,timer=20,running=true;
    for(let i=0;i<10;i++){
      dots.push({x:50+i*((W-100)/9),y:H/2+Math.sin(i*0.6)*30,done:false,num:i+1});
    }
    function draw(){
      ctx.fillStyle='#1a0a04';ctx.fillRect(0,0,W,H);
      // Fabric
      ctx.fillStyle='#3a2a18';ctx.fillRect(20,H/2-50,W-40,100);
      // Seam line
      ctx.strokeStyle='#c9a84c';ctx.lineWidth=2;ctx.setLineDash([6,6]);
      ctx.beginPath();dots.forEach((d,i)=>{i===0?ctx.moveTo(d.x,d.y):ctx.lineTo(d.x,d.y);});
      ctx.stroke();ctx.setLineDash([]);
      dots.forEach(d=>{
        ctx.fillStyle=d.done?'#3dba4e':(d.num===next+1?'#ff8800':'#c9a84c');
        ctx.beginPath();ctx.arc(d.x,d.y,9,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#000';ctx.font='bold 10px Rubik,Arial,sans-serif';ctx.textAlign='center';
        ctx.fillText(d.num+'',d.x,d.y+4);
      });
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';
      ctx.fillText('Next stitch: '+(next+1)+' · Score: '+score+' · '+timer+'s',W/2,H-10);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      const target=dots[next];
      if(target&&Math.hypot(p.x-target.x,p.y-target.y)<14){
        target.done=true;next++;score++;
        if(next>=dots.length){running=false;endGame(score*2,ctx,'Sewn!');return;}
      } else {score=Math.max(0,score-1);}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ TRAP (timing) ============
  function gTrap(ctx,W,H,c,m,ss){
    let score=0,attempts=8,running=true,animal={x:-30,y:H/2,speed:3};
    const zone={x:W/2-50,w:100};
    function draw(){
      ctx.fillStyle='#3a4818';ctx.fillRect(0,0,W,H);
      // Trap zone
      ctx.fillStyle='rgba(220,60,60,0.35)';ctx.fillRect(zone.x,40,zone.w,H-80);
      ctx.strokeStyle='#c00';ctx.lineWidth=2;ctx.strokeRect(zone.x,40,zone.w,H-80);
      // Animal
      ctx.font='38px sans-serif';ctx.textAlign='center';
      ctx.fillText('🦌',animal.x,animal.y);ctx.textAlign='left';
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Tap when deer is in RED zone · Score: '+score+' · Tries: '+attempts,W/2,H-15);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=()=>{if(!running)return;
      if(animal.x>=zone.x&&animal.x<=zone.x+zone.w)score++;
      else score=Math.max(0,score-1);
      attempts--;
      animal.x=-30;animal.speed=rand(2,6);
      if(attempts<=0){running=false;endGame(score*2,ctx,'Trapping done!');return;}
    };
    const phys=setInterval(()=>{if(!running){clearInterval(phys);return;}
      animal.x+=animal.speed;
      if(animal.x>W+30){animal.x=-30;animal.speed=rand(2,6);}
      draw();
    },40);
  }

  // ============ BUILD (stack blocks) ============
  function gBuild(ctx,W,H,c,m,ss){
    let stack=[];let nextX=W/2-40, nextDir=1, nextY=H-30, blockW=80;
    let running=true,score=0,maxBlocks=8;
    function draw(){
      ctx.fillStyle='#3a3018';ctx.fillRect(0,0,W,H);
      // Ground
      ctx.fillStyle='#1a0e04';ctx.fillRect(0,H-15,W,15);
      // Stacked blocks
      stack.forEach(b=>{
        ctx.fillStyle='#c08040';ctx.fillRect(b.x,b.y,b.w,b.h);
        ctx.strokeStyle='#7a4818';ctx.lineWidth=2;ctx.strokeRect(b.x,b.y,b.w,b.h);
      });
      // Moving block
      if(running&&stack.length<maxBlocks){
        ctx.fillStyle='#e0a060';ctx.fillRect(nextX,nextY,blockW,18);
        ctx.strokeStyle='#7a4818';ctx.lineWidth=2;ctx.strokeRect(nextX,nextY,blockW,18);
      }
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Blocks: '+stack.length+'/'+maxBlocks+' · Score: '+score+' – tap to drop',W/2,25);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=()=>{if(!running||stack.length>=maxBlocks)return;
      // Check overlap with previous block
      let prev=stack.length>0?stack[stack.length-1]:{x:W/2-blockW/2,w:blockW};
      const overlap=Math.max(0,Math.min(nextX+blockW,prev.x+prev.w)-Math.max(nextX,prev.x));
      if(overlap<10){running=false;endGame(score,ctx,'Tower toppled!');return;}
      const newX=Math.max(nextX,prev.x);
      const newW=overlap;
      stack.push({x:newX,y:nextY,w:newW,h:18});
      blockW=newW;
      nextY-=20;
      nextX=W/2-blockW/2;
      score+=Math.floor(overlap/5);
      if(stack.length>=maxBlocks){running=false;endGame(score+10,ctx,'Built!');return;}
    };
    const phys=setInterval(()=>{if(!running){clearInterval(phys);return;}
      nextX+=4*nextDir;
      if(nextX<10||nextX+blockW>W-10)nextDir*=-1;
      draw();
    },30);
  }

  // ============ DEMOLISH (tap only marked blocks) ============
  function gDemolish(ctx,W,H,c,m,ss){
    let blocks=[];const rows=4,cols=6;
    for(let r=0;r<rows;r++)for(let cc=0;cc<cols;cc++){
      blocks.push({x:30+cc*((W-60)/cols),y:40+r*((H-100)/rows),w:(W-60)/cols-5,h:(H-100)/rows-5,
        loose:Math.random()>0.55,removed:false});
    }
    let score=0,timer=20,running=true;
    function draw(){
      ctx.fillStyle='#1a0a04';ctx.fillRect(0,0,W,H);
      blocks.forEach(b=>{if(b.removed)return;
        ctx.fillStyle=b.loose?'#c04020':'#80807a';
        ctx.fillRect(b.x,b.y,b.w,b.h);
        ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.strokeRect(b.x,b.y,b.w,b.h);
      });
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/20),12);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Removed loose: '+score+' · '+timer+'s – RED only!',W/2,H-10);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      blocks.forEach(b=>{
        if(!b.removed&&p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){
          b.removed=true;
          if(b.loose)score++;else{running=false;endGame(Math.max(0,score-3),ctx,'You hit a structural block!');return;}
        }
      });
      if(blocks.filter(b=>b.loose&&!b.removed).length===0){running=false;endGame(score*2,ctx,'Cleared!');return;}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ EXTINGUISH (tap fires, they spread) ============
  function gExt(ctx,W,H,c,m,ss){
    let fires=[],score=0,timer=25,running=true;
    for(let i=0;i<3;i++)fires.push({x:rand(50,W-50),y:rand(50,H-60),r:25,out:false,age:0});
    function spread(){if(fires.filter(f=>!f.out).length<8){
      const src=fires.find(f=>!f.out);if(src)fires.push({x:src.x+rand(-60,60),y:src.y+rand(-60,60),r:25,out:false,age:0});
    }}
    function draw(){
      ctx.fillStyle='#2a1004';ctx.fillRect(0,0,W,H);
      fires.forEach(f=>{if(f.out)return;
        ctx.font=f.r+'px sans-serif';ctx.textAlign='center';
        ctx.fillText('🔥',f.x,f.y);ctx.textAlign='left';
      });
      ctx.fillStyle='#1a1008';ctx.fillRect(10,8,W-20,12);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,8,(W-20)*(timer/25),12);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Extinguished: '+score+' · '+timer+'s – they spread!',W/2,H-10);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      fires.forEach(f=>{if(!f.out&&Math.hypot(p.x-f.x,p.y-f.y)<f.r){f.out=true;score++;}});
      draw();
    };
    const phys=setInterval(()=>{if(!running)return;
      if(Math.random()<0.4)spread();
      if(fires.filter(f=>!f.out).length>15){running=false;clearInterval(phys);endGame(score,ctx,'Fire out of control!');}
    },800);
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);clearInterval(phys);endGame(score*2,ctx);}else draw();},1000);
  }

  // ============ KINDLE (rapid clicks) ============
  function gKindle(ctx,W,H,c,m,ss){
    let flame=20,timer=20,running=true,clicks=0;
    function draw(){
      ctx.fillStyle='#1a0a02';ctx.fillRect(0,0,W,H);
      // Fire pit
      ctx.fillStyle='#3a1808';ctx.beginPath();ctx.ellipse(W/2,H-40,120,20,0,0,Math.PI*2);ctx.fill();
      // Flame size
      const fh=flame*2;
      ctx.fillStyle='#ff8800';
      ctx.beginPath();ctx.moveTo(W/2-40,H-40);
      ctx.quadraticCurveTo(W/2-50,H-40-fh,W/2,H-60-fh);
      ctx.quadraticCurveTo(W/2+50,H-40-fh,W/2+40,H-40);ctx.fill();
      ctx.fillStyle='#ffe040';
      ctx.beginPath();ctx.moveTo(W/2-20,H-50);
      ctx.quadraticCurveTo(W/2-25,H-50-fh*0.6,W/2,H-65-fh*0.6);
      ctx.quadraticCurveTo(W/2+25,H-50-fh*0.6,W/2+20,H-50);ctx.fill();
      // Flame meter
      ctx.fillStyle='#1a1008';ctx.fillRect(20,30,W-40,16);
      ctx.fillStyle=flame>30?'#3dba4e':'#e05a30';ctx.fillRect(20,30,(W-40)*Math.min(1,flame/100),16);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 12px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Flame: '+Math.round(flame)+' · '+timer+'s – TAP RAPIDLY to feed fire!',W/2,18);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=()=>{if(!running)return;clicks++;flame=Math.min(100,flame+8);draw();};
    const phys=setInterval(()=>{if(!running)return;flame=Math.max(0,flame-3);draw();},200);
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);clearInterval(phys);endGame(Math.round(flame/2)+clicks,ctx,'Fire built!');}
    },1000);
  }

  // ============ HAMMER (one perfect strike) ============
  function gHammer(ctx,W,H,c,m,ss){
    let cursor=0,dir=1,running=true,shots=3,score=0;
    const zone={lo:0.45,hi:0.55};
    function draw(){
      ctx.fillStyle='#1a0a04';ctx.fillRect(0,0,W,H);
      // Anvil
      ctx.fillStyle='#444';ctx.fillRect(W/2-80,H-60,160,30);
      ctx.font='48px sans-serif';ctx.textAlign='center';
      ctx.fillText('🔨',W/2,H-70);ctx.textAlign='left';
      // Meter
      const bx=40,by=80,bw=W-80,bh=30;
      ctx.fillStyle='#1a1008';ctx.fillRect(bx,by,bw,bh);
      ctx.fillStyle='#3dba4e';ctx.fillRect(bx+bw*zone.lo,by,bw*(zone.hi-zone.lo),bh);
      ctx.fillStyle='#c9a84c';ctx.fillRect(bx+bw*cursor-3,by-6,6,bh+12);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 13px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Shots: '+shots+' · Score: '+score,W/2,40);
      ctx.fillText('TAP when the cursor is in the GREEN zone!',W/2,H-15);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=()=>{if(!running)return;
      if(cursor>=zone.lo&&cursor<=zone.hi){score+=5;}
      else{score=Math.max(0,score-1);}
      shots--;
      if(shots<=0){running=false;endGame(score,ctx,'Final blow done!');return;}
    };
    const loop=setInterval(()=>{if(!running){clearInterval(loop);return;}
      cursor+=0.018*dir;if(cursor>=1){cursor=1;dir=-1;}if(cursor<=0){cursor=0;dir=1;}
      draw();
    },20);
  }

  // ============ CARRY (drag to domain) ============
  function gCarry(ctx,W,H,c,m,ss){
    let items=[];const types=['🍞','📜','🥛','🕯','🧥','🎒'];
    for(let i=0;i<6;i++){items.push({x:W/2,y:H/2,r:22,icon:types[i],domain:Math.random()>0.5?'pub':'priv',placed:false,dragging:false});}
    let score=0,timer=30,running=true,cur=0;
    function spawn(){
      cur=items.findIndex(it=>!it.placed);
      if(cur<0){running=false;endGame(score*3,ctx,'All sorted!');return false;}
      items[cur].x=W/2;items[cur].y=H/2;return true;
    }
    function draw(){
      ctx.fillStyle='#0a0a04';ctx.fillRect(0,0,W,H);
      // Domains
      ctx.fillStyle='#2a3a20';ctx.fillRect(20,40,180,H-100);
      ctx.fillStyle='#3a2a20';ctx.fillRect(W-200,40,180,H-100);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 14px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('🏠 PRIVATE',110,30);
      ctx.fillText('🌳 PUBLIC',W-110,30);
      // Current item
      if(cur>=0&&items[cur]&&!items[cur].placed){
        ctx.font='38px sans-serif';ctx.fillText(items[cur].icon,items[cur].x,items[cur].y+10);
        ctx.font='11px Rubik,Arial,sans-serif';ctx.fillStyle='#c9a84c';
        ctx.fillText('Goes in: '+(items[cur].domain==='pub'?'PUBLIC 🌳':'PRIVATE 🏠'),W/2,80);
      }
      ctx.fillStyle='#1a1008';ctx.fillRect(10,H-25,W-20,10);
      ctx.fillStyle='#3dba4e';ctx.fillRect(10,H-25,(W-20)*(timer/30),10);
      ctx.fillStyle='#ffe5a0';ctx.font='bold 11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Sorted: '+score+'/'+items.length+' · '+timer+'s – drag the item to the correct side',W/2,H-10);
      ctx.textAlign='left';
    }
    spawn();draw();
    let dragging=false;
    c.onmousedown=(e)=>{if(!running)return;const p=mouseXY(e);
      if(cur>=0&&Math.hypot(p.x-items[cur].x,p.y-items[cur].y)<30)dragging=true;
    };
    c.onmousemove=(e)=>{if(!running||!dragging||cur<0)return;
      const p=mouseXY(e);items[cur].x=p.x;items[cur].y=p.y;draw();
    };
    c.onmouseup=(e)=>{if(!running||!dragging||cur<0)return;
      dragging=false;const p=mouseXY(e);
      let placed=null;
      if(p.x<200)placed='priv';
      else if(p.x>W-200)placed='pub';
      if(placed){
        if(placed===items[cur].domain){score++;}else{score=Math.max(0,score-1);timer=Math.max(1,timer-2);}
        items[cur].placed=true;spawn();
      } else {items[cur].x=W/2;items[cur].y=H/2;}
      draw();
    };
    const tick=setInterval(()=>{if(!running)return;timer--;
      if(timer<=0){running=false;clearInterval(tick);endGame(score,ctx);}else draw();},1000);
  }

  // ============ WRITE (trace Hebrew letters by dot order) ============
  function gWrite(ctx,W,H,c,m,ss){
    // Simple letter: aleph-like shape with dots
    const letters=[
      {ch:'א', dots:[[200,80],[200,170],[280,120]]},
      {ch:'ב', dots:[[180,80],[180,170],[280,170],[280,140]]},
      {ch:'ת', dots:[[200,80],[200,170],[300,170],[300,90],[260,90]]},
    ];
    let curL=0,next=0,score=0,running=true;
    function draw(){
      ctx.fillStyle='#f0e8d8';ctx.fillRect(0,0,W,H);
      const L=letters[curL];
      // Draw guide letter faintly
      ctx.fillStyle='rgba(0,0,0,0.08)';ctx.font='160px serif';ctx.textAlign='center';
      ctx.fillText(L.ch,W/2,H/2+50);ctx.textAlign='left';
      // Lines so far
      ctx.strokeStyle='#2a1808';ctx.lineWidth=4;
      ctx.beginPath();for(let i=0;i<next;i++){
        const d=L.dots[i];if(i===0)ctx.moveTo(d[0],d[1]);else ctx.lineTo(d[0],d[1]);
      }ctx.stroke();
      // Dots
      L.dots.forEach((d,i)=>{
        ctx.fillStyle=i<next?'#3dba4e':(i===next?'#ff8800':'#a08060');
        ctx.beginPath();ctx.arc(d[0],d[1],14,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#fff';ctx.font='bold 13px Rubik,Arial,sans-serif';ctx.textAlign='center';
        ctx.fillText((i+1)+'',d[0],d[1]+5);
      });
      ctx.fillStyle='#3a2018';ctx.font='bold 13px Rubik,Arial,sans-serif';
      ctx.fillText('Letter '+(curL+1)+'/'+letters.length+' · Tap dots in order',W/2,30);
      ctx.textAlign='left';
    }
    draw();
    c.onclick=(e)=>{if(!running)return;
      const p=mouseXY(e);
      const L=letters[curL];
      const tgt=L.dots[next];
      if(tgt&&Math.hypot(p.x-tgt[0],p.y-tgt[1])<22){
        next++;
        if(next>=L.dots.length){
          score++;curL++;next=0;
          if(curL>=letters.length){running=false;endGame(score*5,ctx,'Letters written!');return;}
        }
      }
      draw();
    };
  }
}
export function workshopGame(job, callback){
  var canvas=document.getElementById('mg-canvas');
  if(!canvas){ callback(true); return; }
  var ctx=canvas.getContext('2d');touchable(canvas);
  var W=540,H=220, done=false, animId=null, keyHandler=null;
  function finish(passed){
    if(done) return; done=true; if(!canvas.isConnected) return;
    canvas.onclick=null; canvas.onmousemove=null; canvas.onmousedown=null; canvas.onmouseup=null;
    if(keyHandler) document.removeEventListener('keydown',keyHandler);
    if(animId) cancelAnimationFrame(animId);
    var ms=document.getElementById('mg-status'); if(ms) ms.textContent=passed?'✅ Success!':'❌ Failed!';
    setTimeout(function(){ callback(passed); }, 600);
  }
  function mxy(e){ var r=canvas.getBoundingClientRect(); return {x:(e.clientX-r.left)*(W/r.width), y:(e.clientY-r.top)*(H/r.height)}; }

  if(job.id==='wj_tzitzit'){
    var total=13, dots=[], score=0;
    function spawn(){ if(dots.filter(function(d){return d.active;}).length>=3) return; dots.push({x:40+Math.random()*(W-80),y:30+Math.random()*(H-60),r:16,active:true,life:200,maxLife:200}); }
    for(var i=0;i<4;i++) spawn();
    canvas.onclick=function(e){ var p=mxy(e); for(var j=0;j<dots.length;j++){ var d=dots[j]; if(d.active&&Math.hypot(p.x-d.x,p.y-d.y)<d.r+8){ d.active=false; score++; if(score>=total)finish(true); else spawn(); return; } } };
    (function render(){ if(done||!canvas.isConnected)return; ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Knots tied: '+score+'/'+total,W/2,18);ctx.textAlign='left';
      for(var j=0;j<dots.length;j++){ var d=dots[j]; if(!d.active)continue; d.life--; if(d.life<=0){ finish(false); return; }
        var a=d.life/d.maxLife, pulse=1+0.12*Math.sin(Date.now()/200);
        ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#c9a84c';ctx.beginPath();ctx.arc(d.x,d.y,d.r*pulse,0,Math.PI*2);ctx.fill();
        ctx.font='14px sans-serif';ctx.textAlign='center';ctx.fillText('🪢',d.x,d.y+5);
        ctx.fillStyle='rgba(255,255,255,0.2)';ctx.fillRect(d.x-d.r,d.y+d.r+3,d.r*2,4);
        ctx.fillStyle='#3dba4e';ctx.fillRect(d.x-d.r,d.y+d.r+3,d.r*2*a,4);ctx.restore();ctx.textAlign='left'; }
      animId=requestAnimationFrame(render); })();

  } else if(job.id==='wj_batim'){
    var corners=[{x:120+Math.random()*40-20,y:60+Math.random()*30-15},{x:300+Math.random()*40-20,y:60+Math.random()*30-15},{x:300+Math.random()*40-20,y:160+Math.random()*30-15},{x:120+Math.random()*40-20,y:160+Math.random()*30-15}];
    var target=[{x:130,y:60},{x:280,y:60},{x:280,y:170},{x:130,y:170}], dragging=-1, timeLeft=600;
    canvas.onmousedown=function(e){ var p=mxy(e); dragging=corners.findIndex(function(c){return Math.hypot(c.x-p.x,c.y-p.y)<20;}); };
    canvas.onmousemove=function(e){ if(dragging<0)return; var p=mxy(e); corners[dragging].x=Math.max(10,Math.min(W-10,p.x)); corners[dragging].y=Math.max(10,Math.min(H-10,p.y)); };
    canvas.onmouseup=function(){ dragging=-1; };
    function sScore(){ return corners.reduce(function(s,c,i){return s+Math.hypot(c.x-target[i].x,c.y-target[i].y);},0); }
    (function render(){ if(done||!canvas.isConnected)return; timeLeft--; if(timeLeft<=0){ finish(sScore()<70); return; } var sc=sScore(); if(sc<28){ finish(true); return; }
      ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      ctx.strokeStyle='rgba(201,168,76,0.3)';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();target.forEach(function(p,i){i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.closePath();ctx.stroke();ctx.setLineDash([]);
      ctx.strokeStyle=sc<45?'#3dba4e':'#e05a30';ctx.lineWidth=3;ctx.beginPath();corners.forEach(function(p,i){i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.closePath();ctx.stroke();
      corners.forEach(function(c){ctx.fillStyle='#c9a84c';ctx.beginPath();ctx.arc(c.x,c.y,8,0,Math.PI*2);ctx.fill();});
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Match the gold square! Accuracy: '+Math.max(0,100-Math.floor(sc/1.5))+'%  Time: '+Math.ceil(timeLeft/30)+'s',W/2,H-8);ctx.textAlign='left';
      animId=requestAnimationFrame(render); })();

  } else if(job.id==='wj_parshiyot'){
    var letters='אבגדהוזחטיכלמנסעפצקרשת'.split('');
    var typed=0,current=null,lifeMax=200,life=0,mistakes=0;
    function next(){ current=letters[Math.floor(Math.random()*letters.length)]; life=lifeMax; }
    next();
    var map={a:'א',b:'ב',g:'ג',d:'ד',h:'ה',v:'ו',z:'ז',x:'ח',t:'ט',y:'י',k:'כ',l:'ל',m:'מ',n:'נ',s:'ס',p:'פ',c:'צ',q:'ק',r:'ר',w:'ש',f:'ת'};
    keyHandler=function(e){ if(done)return; var pr=map[(e.key||'').toLowerCase()]; if(!pr)return; if(pr===current){ typed++; if(typed>=10)finish(true); else next(); } else { mistakes++; if(mistakes>=5)finish(false); } };
    document.addEventListener('keydown',keyHandler);
    letterPad(letters,function(l){keyHandler({key:Object.keys(map).find(function(k){return map[k]===l;})});});
    (function render(){ if(done||!canvas.isConnected)return; life--; if(life<=0){ mistakes++; if(mistakes>=5){finish(false);return;} next(); }
      ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      ctx.fillStyle='#c9a84c';ctx.font='bold 80px serif';ctx.textAlign='center';ctx.fillText(current||'',W/2,H*0.58);
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.fillText('Tap this letter below! '+typed+'/10  Mistakes: '+mistakes+'/5',W/2,18);
      
      ctx.fillStyle='#1a1008';ctx.fillRect(W/2-100,H*0.74,200,8);ctx.fillStyle=life>70?'#3dba4e':'#e05a30';ctx.fillRect(W/2-100,H*0.74,200*(life/lifeMax),8);ctx.textAlign='left';
      animId=requestAnimationFrame(render); })();

  } else if(job.id==='wj_retzuot'){
    var dye=50,timer=0,totalTime=450,prog=0;
    canvas.onclick=function(){ dye=Math.min(100,dye+8); };
    (function render(){ if(done||!canvas.isConnected)return; timer++; dye=Math.max(0,dye-0.12); var inZone=dye>=65&&dye<=85;
      if(inZone)prog++; else prog=Math.max(0,prog-2); if(prog>=180){finish(true);return;} if(timer>=totalTime){finish(dye>=60&&dye<=90);return;}
      ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      var vx=W/2-50,vw=100,vh=160,vy=30; ctx.fillStyle='#2a1a08';ctx.fillRect(vx,vy,vw,vh);
      var fh=vh*(dye/100); ctx.fillStyle=inZone?'#1a1a1a':'#8b0000';ctx.fillRect(vx,vy+vh-fh,vw,fh);
      ctx.strokeStyle='#3dba4e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(vx-10,vy+vh-vh*0.85);ctx.lineTo(vx+vw+10,vy+vh-vh*0.85);ctx.stroke();ctx.beginPath();ctx.moveTo(vx-10,vy+vh-vh*0.65);ctx.lineTo(vx+vw+10,vy+vh-vh*0.65);ctx.stroke();
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Keep dye in the GREEN ZONE – tap to add!',W/2,H-8);ctx.fillText('Level: '+Math.round(dye)+'%',W/2,18);
      ctx.fillStyle='#222';ctx.fillRect(W/2-150,H-26,300,7);ctx.fillStyle='#3dba4e';ctx.fillRect(W/2-150,H-26,300*(prog/180),7);ctx.textAlign='left';
      animId=requestAnimationFrame(render); })();

  } else if(job.id==='wj_wool'){
    var angle=0,speed=0,tgt=3.2,tol=0.6,zone=0,totalTime=550;
    canvas.onclick=function(){ speed=Math.min(8,speed+0.9); };
    (function render(){ if(done||!canvas.isConnected)return; speed=Math.max(0,speed-0.04); angle+=speed*0.05; var inZone=Math.abs(speed-tgt)<=tol;
      if(inZone)zone++; else zone=Math.max(0,zone-1); if(zone>=200){finish(true);return;} if(totalTime--<=0){finish(zone>=100);return;}
      ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      var cx=W/2-40,cy=H/2,wr=68; ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);ctx.strokeStyle='#8b5a14';ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,wr,0,Math.PI*2);ctx.stroke();
      for(var i=0;i<8;i++){var a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*wr,Math.sin(a)*wr);ctx.stroke();}
      ctx.fillStyle='#c9a84c';ctx.beginPath();ctx.arc(wr,0,7,0,Math.PI*2);ctx.fill();ctx.restore();
      var gx=W-80,gy=40,gh=140; ctx.fillStyle='#1a1008';ctx.fillRect(gx,gy,24,gh);
      ctx.fillStyle=inZone?'#3dba4e':'#4a90d9';ctx.fillRect(gx,gy+gh*(1-speed/8),24,gh*(speed/8));
      ctx.strokeStyle='#3dba4e';ctx.lineWidth=2;ctx.strokeRect(gx-2,gy+gh*(1-(tgt+tol)/8)-1,28,gh*(tol*2/8)+2);
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Tap to spin! Keep speed in the green zone.',W/2,18);ctx.fillText('Hold steady: '+zone+'/200',W/2,H-8);ctx.textAlign='left';
      animId=requestAnimationFrame(render); })();

  } else if(job.id==='wj_assemble'){
    var comps=[{name:'Batim',icon:'📦',x:80,y:80},{name:'Parshiyos',icon:'📜',x:200,y:80},{name:'Retzuos',icon:'🖤',x:320,y:80},{name:'Shel Yad',icon:'🤚',x:440,y:80}];
    var order=[0,1,3,2], step=0, mistakes=0;
    canvas.onclick=function(e){ var p=mxy(e); for(var i=0;i<comps.length;i++){ var c=comps[i]; if(!c.placed&&Math.hypot(p.x-c.x,p.y-c.y)<34){ if(i===order[step]){ c.placed=true; step++; if(step>=4)finish(true); } else { mistakes++; if(mistakes>=3)finish(false); } return; } } };
    var orderNames=order.map(function(i){return comps[i].name;});
    (function render(){ if(done||!canvas.isConnected)return; ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      comps.forEach(function(c,i){ ctx.fillStyle=c.placed?'#2a4a2a':(i===order[step]?'rgba(201,168,76,0.2)':'rgba(201,168,76,0.08)'); ctx.strokeStyle=c.placed?'#3dba4e':(i===order[step]?'#c9a84c':'#c9a84c44'); ctx.lineWidth=2;
        ctx.beginPath(); if(ctx.roundRect)ctx.roundRect(c.x-34,c.y-34,68,68,8); else ctx.rect(c.x-34,c.y-34,68,68); ctx.fill();ctx.stroke();
        ctx.font='26px sans-serif';ctx.textAlign='center';ctx.fillText(c.icon,c.x,c.y+8);
        ctx.fillStyle=c.placed?'#3dba4e':'#ffe5a0';ctx.font='bold 9px Rubik,Arial,sans-serif';ctx.fillText(c.placed?'✓':c.name,c.x,c.y+30);ctx.textAlign='left'; });
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.textAlign='center';
      ctx.fillText('Tap components in the correct assembly order!',W/2,H-26);
      ctx.fillText('Step '+step+'/4  Mistakes: '+mistakes+'/3  ·  Next: '+(orderNames[step]||'Done!'),W/2,H-8);ctx.textAlign='left';
      animId=requestAnimationFrame(render); })();

  } else {
    var score=0,needed=5,targets=[];
    function spawnT(){ targets.push({x:30+Math.random()*(W-60),y:30+Math.random()*(H-60),r:22,life:130,maxLife:130}); }
    for(var i=0;i<3;i++) spawnT();
    canvas.onclick=function(e){ var p=mxy(e); for(var j=0;j<targets.length;j++){ var t=targets[j]; if(Math.hypot(p.x-t.x,p.y-t.y)<t.r){ t.life=0; score++; if(score>=needed){finish(true);return;} } } };
    (function render(){ if(done||!canvas.isConnected)return; targets.forEach(function(t){ t.life--; if(t.life<=0){ t.x=30+Math.random()*(W-60); t.y=30+Math.random()*(H-60); t.life=130; } });
      ctx.fillStyle='#0a0500';ctx.fillRect(0,0,W,H);
      targets.forEach(function(t){ ctx.fillStyle='rgba(201,168,76,'+(t.life/t.maxLife)*0.8+')';ctx.beginPath();ctx.arc(t.x,t.y,t.r,0,Math.PI*2);ctx.fill();ctx.font='18px sans-serif';ctx.textAlign='center';ctx.fillText(job.icon,t.x,t.y+7);ctx.textAlign='left'; });
      ctx.fillStyle='#c9a84c66';ctx.font='11px Rubik,Arial,sans-serif';ctx.textAlign='center';ctx.fillText('Tap the targets! '+score+'/'+needed,W/2,18);ctx.textAlign='left';
      animId=requestAnimationFrame(render); })();
  }
}

// Hook talkToNPC + buyItem to refresh sidebar
