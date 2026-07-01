(function(){
  /* ---------- nav stuck state ---------- */
  var nav = document.getElementById('nav');
  var lastY = 0;
  window.addEventListener('scroll', function(){
    var y = window.scrollY;
    if(nav){
      nav.classList.toggle('stuck', y > 8);
      // hide when scrolling down (past the hero top), show when scrolling up
      if(y > 120 && y > lastY) nav.classList.add('hidden');
      else nav.classList.remove('hidden');
    }
    lastY = y;
  }, {passive:true});

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold:0.18});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* ---------- build falling snack bits ---------- */
  var fall = document.getElementById('fall');
  var bits = [];
  if(fall){
    var classes = ['o','g','o','g','o'];
    for(var i=0;i<26;i++){
      var b = document.createElement('span');
      b.className = 'bit ' + classes[i % classes.length];
      var startX = 46 + Math.random()*8;        // start near pouch mouth (%)
      var endX = 30 + Math.random()*40;          // spread into bowl (%)
      var delay = Math.random();                 // 0..1 progress offset
      b.dataset.sx = startX; b.dataset.ex = endX; b.dataset.delay = delay;
      b.style.left = startX + '%';
      fall.appendChild(b);
      bits.push(b);
    }
  }

  /* ---------- scroll-to-play scene ---------- */
  var scene = document.getElementById('scene');
  var packM = document.getElementById('packMasala');
  var packR = document.getElementById('packRock');
  var packI = document.getElementById('packIndori');
  var openPack = document.getElementById('hpackopen');
  var beanStream = document.getElementById('beanstream');
  var bowl  = document.getElementById('hbowl');
  var beanInfo = document.getElementById('beanInfo');
  var finalStat = document.getElementById('finalStat');
  var beans=[];
  if(beanStream){
    for(var bi=0;bi<26;bi++){
      var im=document.createElement('img');
      im.className='bean'; im.src=(window.__resources&&window.__resources.bean)?window.__resources.bean:'../assets/bean.png'; im.alt=''; im.setAttribute('draggable','false');
      beanStream.appendChild(im);
      beans.push({el:im, d:Math.random(), x0:53+Math.random()*3, x1:22+Math.random()*26});
    }
  }
  var cap   = document.getElementById('cap');
  var capEy = document.getElementById('capEy');
  var capH  = document.getElementById('capH');
  var capCta= document.getElementById('capCta');
  var hint  = document.getElementById('scrollHint');

  function clamp(v){ return Math.max(0, Math.min(1, v)); }
  function lerp(a,b,t){ return a + (b-a)*t; }
  function ease(t){ return t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2; }
  function seg(p,a,b){ return clamp((p-a)/(b-a)); }
  function T(el,x,y,rot,sc){ el.style.transform='translate(-50%,-50%) translate('+x+'vw,'+y+'vh) rotateY('+rot+'deg) scale('+sc+')'; }

  var CAPS = [
    {at:0.00,pos:'cap-left',ey:'\u2605 Masala Mania',h:'Chips<br>could never.',cta:0},
    {at:0.20,pos:'cap-left',ey:'\u2605 Himalayan Rock Salt',h:'46g.<br>No apologies.',cta:0},
    {at:0.30,pos:'cap-left',ey:'\u2605 Indori Chatka',h:'Makhana<br>who?',cta:0},
    {at:0.40,pos:'cap-top',ey:'\u2605 Three desi flavours',h:'Pick your<br>fighter.',cta:0},
    {at:0.58,pos:'cap-left',ey:'\u2605 Fan favourite',h:'Main character<br>energy.',cta:0},
    {at:0.72,pos:'cap-left',ey:'\u2605 Roasted in olive oil',h:'Baked,<br>never fried.',cta:0},
    {at:0.90,pos:'cap-top',ey:'\u2605 Bye bye, protein bars',h:'42g protein.<br>Zero guilt.',cta:1}
  ];
  var curCap=-1;
  function setCap(p){
    var idx=0;
    for(var i=0;i<CAPS.length;i++){ if(p>=CAPS[i].at) idx=i; }
    if(idx===curCap) return;
    curCap=idx; var c=CAPS[idx];
    if(cap) cap.className='scene-cap '+c.pos;
    if(capEy) capEy.innerHTML=c.ey;
    if(capH) capH.innerHTML=c.h;
    if(capCta) capCta.style.display = c.cta ? 'inline-block':'none';
  }

  function render(p){
    if(hint) hint.style.opacity=clamp(1-p/0.05);
    setCap(p);
    if(capCta) capCta.style.opacity = (curCap===CAPS.length-1) ? seg(p,0.92,0.97).toFixed(3) : '0';

    // reset (hidden by default each frame)
    packM.style.opacity=0; packR.style.opacity=0; packI.style.opacity=0;
    if(openPack) openPack.style.opacity=0;
    bowl.style.opacity=0;
    if(beanInfo) beanInfo.style.opacity=0;
    if(finalStat) finalStat.style.opacity=0;
    if(cap) cap.style.opacity = (p>0.80)?0:1;

    var floatY=Math.sin(p*30)*1.1;
    var HX=26; // solo packs sit on the right; lineup slides back to centre

    if(p<0.225){
      // S1: orange centered, flips into blue
      var fOB=seg(p,0.11,0.19), oIn=seg(p,0,0.05);
      T(packM,HX,floatY, lerp(0,90,ease(fOB)), lerp(0.9,1,oIn));
      packM.style.opacity=((fOB<0.5?1:0)*oIn).toFixed(3);
      T(packR,HX,floatY, lerp(-90,0,ease(fOB)), 1);
      packR.style.opacity=(fOB<0.5?0:1).toFixed ? (fOB<0.5?0:1) : 0;
    } else if(p<0.34){
      // S2: blue flips into purple
      var fBP=seg(p,0.26,0.34);
      T(packR,HX,floatY, lerp(0,90,ease(fBP)), 1);
      packR.style.opacity=(fBP<0.5?1:0);
      T(packI,HX,floatY, lerp(-90,0,ease(fBP)), 1);
      packI.style.opacity=(fBP<0.5?0:1);
    } else if(p<0.40){
      // purple holds center
      T(packI,HX,0,0,1); packI.style.opacity=1;
    } else if(p<0.56){
      // S3: lineup forms (orange left, purple center, blue right) + push-in
      var cIn=seg(p,0.40,0.50), set=seg(p,0.50,0.56);
      var push=lerp(1,1.05,ease(set));
      var slide=lerp(HX,0,ease(cIn)); // slide lineup from right back to centre
      var lineY=lerp(0,14,ease(cIn)); // drop lineup lower so the top caption clears it
      T(packI,slide,lineY,0, lerp(1,0.56,ease(cIn))*push); packI.style.opacity=1;
      T(packM, slide+lerp(-60,-26,ease(cIn)),lineY, lerp(-40,0,ease(cIn)), 0.56*push); packM.style.opacity=cIn.toFixed(3);
      T(packR, slide+lerp(60,26,ease(cIn)),lineY, lerp(40,0,ease(cIn)), 0.56*push); packR.style.opacity=cIn.toFixed(3);
    } else if(p<0.70){
      // S4: orange becomes hero, purple+blue exit
      var dOut=seg(p,0.56,0.64), zoom=seg(p,0.62,0.70);
      T(packM, lerp(-26,HX,ease(dOut)),0, lerp(0,6,zoom), lerp(0.69,1.05,ease(Math.max(dOut,zoom)))); packM.style.opacity=1;
      T(packI, lerp(0,-66,ease(dOut)),0,0,0.66); packI.style.opacity=(1-dOut).toFixed(3);
      T(packR, lerp(26,72,ease(dOut)),0,0,0.66); packR.style.opacity=(1-dOut).toFixed(3);
    } else {
      // S5: orange hero out
      var oFade=seg(p,0.60,0.66);
      if(oFade<1){ T(packM,HX,0, lerp(6,0,oFade), lerp(1.05,1,oFade)); packM.style.opacity=(1-oFade).toFixed(3); }
      // open pack: centre-right, top fully visible, tilts to pour
      var openIn=seg(p,0.64,0.71), openOut=seg(p,0.78,0.86);
      var tilt=lerp(0,-30,ease(seg(p,0.69,0.78)));
      openPack.style.opacity=Math.max(0,Math.min(openIn,1-openOut)).toFixed(3);
      openPack.style.transform='translate(-50%,-50%) translate(30vw,5vh) rotate('+tilt+'deg) scale('+lerp(0.96,1.16,ease(openIn))+')';
      // beans fall only AFTER the pack disappears — solo stretch
      var bp=seg(p,0.78,0.86);
      beans.forEach(function(b){
        var local=clamp((bp - b.d*0.5)/0.5);
        var x=lerp(b.x0,b.x1,local);
        var y=lerp(33,120,ease(local));
        var sc=lerp(0.5,2.6,local);
        b.el.style.transform='translate('+x+'vw,'+y+'vh) rotate('+(local*360)+'deg) scale('+sc+')';
        b.el.style.opacity=(local>0.02 && local<0.94)?1:0;
      });
      // nutrition text (kept far-left, clear of the right-side beans)
      var infoOp=Math.min(seg(p,0.80,0.83), 1-seg(p,0.855,0.875));
      if(beanInfo) beanInfo.style.opacity=Math.max(0,infoOp).toFixed(3);
      // bowl rises from the bottom once beans have exited
      var bowlIn=seg(p,0.86,0.905);
      var riseY=lerp(86,0,ease(bowlIn));
      bowl.style.opacity=bowlIn>0?1:0;
      bowl.style.transform='translate(-50%,-50%) translateY('+riseY+'vh) scale(1.02)';
      // final 42g stat animates in early, then long hold so the CTA is clickable
      var fin=seg(p,0.90,0.94);
      if(finalStat){
        finalStat.style.opacity=fin.toFixed(3);
        finalStat.style.transform='translate(-50%,'+lerp(24,0,ease(fin))+'px)';
      }
    }
  }

  var _target=0, _cur=0, _raf=null;
  function onScroll(){
    if(!scene) return;
    var rect = scene.getBoundingClientRect();
    var total = scene.offsetHeight - window.innerHeight;
    _target = clamp(-rect.top / total);
    if(!_raf) _raf=requestAnimationFrame(smooth);
  }
  function smooth(){
    // easy-ease: glide the current progress toward the scroll target
    _cur += (_target - _cur) * 0.12;
    if(Math.abs(_target - _cur) < 0.0004){ _cur = _target; _raf=null; render(_cur); return; }
    render(_cur);
    _raf=requestAnimationFrame(smooth);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  render(0); onScroll();

  /* ---------- interactive comparison ---------- */
  var DATA = {
    protein:  {unit:'Grams of protein per 100g · more is better', better:'high', max:50,
               v:{promunch:42.6, makhana:9.5, chips:24, peanuts:25.8}},
    fibre:    {unit:'Grams of fibre per 100g · more is better', better:'high', max:16,
               v:{promunch:10.5, makhana:14.5, chips:7.5, peanuts:8.5}},
    calories: {unit:'Calories per 100g · less is better', better:'low', max:650,
               v:{promunch:230, makhana:356, chips:360, peanuts:567}},
    fat:      {unit:'Grams of fat per 100g · less is better', better:'low', max:52,
               v:{promunch:0.5, makhana:1.2, chips:13.5, peanuts:49.2}}
  };
  var rows = document.querySelectorAll('#cmpRows .cmp-row');
  var unitEl = document.getElementById('cmpUnit');
  var multiEl = document.getElementById('cmpMulti');
  var capEl = document.getElementById('cmpCap');
  var badgeEl = document.getElementById('cmpBadge');
  var TEX = {
    promunch:'../assets/cmp-promunch.jpg',
    makhana:'../assets/cmp-makhana.jpg',
    chips:'../assets/cmp-proteinbar.jpg',
    peanuts:'../assets/cmp-peanuts.jpg'
  };
  rows.forEach(function(r){
    var fill = r.querySelector('.cmp-fill');
    var tex = document.createElement('div');
    tex.className = 'cmp-tex';
    tex.style.backgroundImage = 'url("' + TEX[r.dataset.key] + '")';
    fill.insertBefore(tex, fill.firstChild);
  });
  function sizeTex(){
    rows.forEach(function(r){
      var track = r.querySelector('.cmp-track');
      var tex = r.querySelector('.cmp-tex');
      if(track && tex) tex.style.width = track.clientWidth + 'px';
    });
  }
  var CAP = {
    protein:{n:42.6,c:24,word:'more protein than a protein bar'},
    fibre:{n:10.5,c:7.5,word:'more fibre than a protein bar'},
    calories:{n:360,c:230,word:'fewer calories than a protein bar'},
    fat:{n:13.5,c:0.5,word:'less fat than a protein bar'}
  };
  function tween(el,to,unit){
    var from=0,start=null,dur=700;
    function step(ts){
      if(!start)start=ts;
      var p=Math.min(1,(ts-start)/dur);
      var e=1-Math.pow(1-p,3);
      var v=from+(to-from)*e;
      el.textContent=(to%1!==0?v.toFixed(1):Math.round(v))+unit;
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function paint(metric){
    var d = DATA[metric];
    if(unitEl) unitEl.textContent = d.unit;
    sizeTex();
    // dynamic hero multiplier vs potato chips
    var c = CAP[metric];
    var mult = (c.n/c.c);
    if(multiEl) tween(multiEl, mult, '×');
    if(capEl) capEl.textContent = c.word;
    // winner badge: only when Promunch leads the metric
    var vals = Object.keys(d.v).map(function(k){return d.v[k];});
    var pv = d.v.promunch;
    var wins = (d.better==='high') ? (pv >= Math.max.apply(null,vals)) : (pv <= Math.min.apply(null,vals));
    if(badgeEl) badgeEl.classList.toggle('hide', !wins);
    rows.forEach(function(r){
      var key = r.dataset.key;
      var val = d.v[key];
      var pct = Math.max(4, Math.min(100, (val/d.max)*100));
      var fill = r.querySelector('.cmp-fill');
      var label = r.querySelector('.cmp-val');
      fill.style.width = pct + '%';
      var unit = (metric==='calories') ? ' kcal' : 'g';
      tween(label, val, unit);
    });
  }
  window.addEventListener('resize', sizeTex);
  var tabs = document.querySelectorAll('#cmpTabs button');
  tabs.forEach(function(b){
    b.addEventListener('click', function(){
      tabs.forEach(function(x){x.classList.remove('on');});
      b.classList.add('on');
      paint(b.dataset.metric);
    });
  });
  // paint protein once the section reveals (so bars animate from 0)
  var cmpSection = document.getElementById('compare');
  if(cmpSection){
    var pio = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ paint('protein'); pio.disconnect(); }});
    }, {threshold:0.3});
    pio.observe(cmpSection);
  }

  /* ---------- duplicate UGC lane for seamless loop ---------- */
  var lane = document.getElementById('ugcLane');
  if(lane){ lane.innerHTML += lane.innerHTML; }

  /* ---------- mini game: Hit Your Macros ---------- */
  (function(){
    var area=document.getElementById('gArea'); if(!area) return;
    var bowl=document.getElementById('gBowl');
    var pEl=document.getElementById('gP'), cEl=document.getElementById('gC'), timeEl=document.getElementById('gTime');
    var pM=document.getElementById('gPMeter'), cM=document.getElementById('gCMeter');
    var startO=document.getElementById('gStart'), endO=document.getElementById('gEnd'), btn=document.getElementById('gBtn'), again=document.getElementById('gAgain');
    var resH=document.getElementById('gResultH'), resK=document.getElementById('gResultK'), resCap=document.getElementById('gResultCap'), codeEl=document.getElementById('gCode'), copyBtn=document.getElementById('gCopy');

    var P_GOAL=120, C_CAP=1800, DUR=45;
    // tier: 'p' Promunch (orange) · 'g' healthy (green) · 'b' junk (black)
    var FOODS=[
      {l:'MASALA',p:16,c:50,f:0.5,tier:'p',img:'../assets/food-masala.png'},
      {l:'INDORI',p:15,c:50,f:0.5,tier:'p',img:'../assets/food-indori.png'},
      {l:'ROCK SALT',p:16,c:48,f:0.5,tier:'p',img:'../assets/food-rocksalt.png'},
      {l:'PEANUTS',p:9,c:90,f:6,tier:'g',img:'../assets/food-peanuts.png'},
      {l:'PANEER',p:8,c:95,f:5,tier:'g',img:'../assets/food-paneer.png'},
      {l:'SPROUTS',p:7,c:70,f:1,tier:'g',img:'../assets/food-sprouts.png'},
      {l:'TOFU',p:8,c:85,f:4,tier:'g',img:'../assets/food-tofu.webp'},
      {l:'CHIPS',p:3,c:190,f:14,tier:'b',img:'../assets/food-chips.png'},
      {l:'SAMOSA',p:4,c:260,f:18,tier:'b',img:'../assets/food-samosa.png'},
      {l:'BURGER',p:12,c:330,f:22,tier:'b',img:'../assets/food-burger.png'},
      {l:'DONUT',p:2,c:300,f:20,tier:'b',img:'../assets/food-donut.png'}
    ];
    var running=false, P=0,C=0, timeLeft=DUR, bowlX=0.5, items=[], raf=null, lastSpawn=0, lastT=0, timer=null;

    function setBowl(){ bowl.style.left=(bowlX*100)+'%'; }
    function pointer(e){
      var r=area.getBoundingClientRect();
      var x=(e.touches?e.touches[0].clientX:e.clientX)-r.left;
      bowlX=Math.max(0.06,Math.min(0.94,x/r.width)); setBowl();
    }
    area.addEventListener('mousemove',pointer);
    area.addEventListener('touchmove',function(e){pointer(e);e.preventDefault();},{passive:false});
    document.addEventListener('keydown',function(e){
      if(!running) return;
      if(e.key==='ArrowLeft'){bowlX=Math.max(0.06,bowlX-0.06);setBowl();}
      if(e.key==='ArrowRight'){bowlX=Math.min(0.94,bowlX+0.06);setBowl();}
    });

    function spawn(){
      var diff=(DUR-timeLeft)/DUR; if(diff<0)diff=0; if(diff>1)diff=1;
      var roll=Math.random(), tier = roll<(0.30-diff*0.07) ? 'p' : (roll<(0.58-diff*0.13) ? 'g' : 'b');
      var pool=FOODS.filter(function(f){return f.tier===tier;});
      var food=pool[Math.floor(Math.random()*pool.length)];
      var cls = tier==='p' ? 'g-good o' : (tier==='g' ? 'g-good' : 'g-bad');
      var el=document.createElement('div');
      el.className='g-item '+cls;
      el.innerHTML='<img src="'+food.img+'" alt="" draggable="false"><span>'+food.l+'</span>';
      var x, tries=0;
      do { x=0.08+Math.random()*0.84; tries++; }
      while(tries<14 && items.some(function(it){ return it.y<150 && Math.abs(it.x-x)<0.15; }));
      el.style.left=(x*100)+'%'; el.style.top='-34px';
      area.appendChild(el);
      items.push({el:el,x:x,y:-34,v:(80+Math.random()*46)*(1+diff*1.25),food:food});
    }
    function pop(x,txt,cls){
      var p=document.createElement('div'); p.className='g-pop'; p.textContent=txt;
      if(cls)p.style.color=cls; p.style.left=(x*100)+'%'; p.style.bottom='80px';
      area.appendChild(p); setTimeout(function(){p.remove();},600);
    }
    function loop(ts){
      if(!running) return;
      if(!lastT)lastT=ts; var dt=(ts-lastT)/1000; lastT=ts;
      var gap = 880 - 470*((DUR-timeLeft)/DUR);
      if(ts-lastSpawn>gap){ spawn(); lastSpawn=ts; }
      var h=area.clientHeight, catchY=h-176;
      for(var i=items.length-1;i>=0;i--){
        var it=items[i]; it.y+=it.v*dt; it.el.style.top=it.y+'px';
        if(it.y>=catchY && !it.done){
          it.done=true; // only resolve once at the catch line
          if(Math.abs(it.x-bowlX)<0.13){
            var fd=it.food;
            P+=fd.p; C+=fd.c;
            if(fd.tier==='b') pop(it.x,fd.l+' +'+fd.c+' kcal','#C7361A');
            else pop(it.x,fd.l+' +'+fd.p+'g protein');
            updateHUD();
            it.el.remove(); items.splice(i,1); continue; // caught → vanish into bowl
          }
          // missed → keep falling past the line
        }
        if(it.y > h+60){ it.el.remove(); items.splice(i,1); continue; }
      }
      raf=requestAnimationFrame(loop);
    }
    function bar(el,val,cap){
      var pct=Math.min(100,(val/cap)*100);
      el.style.width=pct+'%';
      el.classList.toggle('warn', val>cap);
    }
    function updateHUD(){
      pEl.textContent=Math.round(P); cEl.textContent=Math.round(C);
      bar(pM,P,P_GOAL); bar(cM,C,C_CAP);
      if(C>C_CAP){ finish(false,'over'); return; }
      if(P>=P_GOAL){ finish(true); }
    }
    function tick(){
      timeLeft--; timeEl.textContent=timeLeft;
      if(timeLeft<=0){ finish(P>=P_GOAL && C<=C_CAP, P>=P_GOAL?'':'short'); }
    }
    function start(){
      P=0;C=0;timeLeft=DUR;items.forEach(function(it){it.el.remove();});items=[];
      pEl.textContent='0';cEl.textContent='0';timeEl.textContent=DUR;
      pM.style.width='0%';cM.style.width='0%';
      pM.classList.remove('warn');cM.classList.remove('warn');
      startO.classList.add('hide');endO.classList.add('hide');
      running=true;lastT=0;lastSpawn=0;setBowl();
      area.classList.add('playing');
      raf=requestAnimationFrame(loop); timer=setInterval(tick,1000);
    }
    function finish(win,why){
      if(!running) return; running=false;
      area.classList.remove('playing');
      cancelAnimationFrame(raf); clearInterval(timer);
      items.forEach(function(it){it.el.remove();}); items=[];
      if(win){
        resK.textContent='Macros on point!';
        resH.textContent=Math.round(P)+'g protein · '+Math.round(C)+' kcal';
        codeEl.textContent='PROTEIN20';
        resCap.textContent='You hit your protein and stayed in budget. Enjoy 20% off your first box.';
      } else {
        if(why==='over'){
          resK.textContent='Calories blown!';
          resH.textContent='You went over: '+Math.round(C)+' kcal';
        } else {
          resK.textContent='Came up short!';
          resH.textContent='Only '+Math.round(P)+'g of '+P_GOAL+'g protein';
        }
        codeEl.textContent='PROMUNCH10';
        resCap.textContent='Here\u2019s a coupon for Promunch \u2014 this might help you stay within your nutritional goals next time. 10% off.';
      }
      endO.classList.remove('hide');
    }
    btn.addEventListener('click',start);
    again.addEventListener('click',start);
    copyBtn.addEventListener('click',function(){
      var t=codeEl.textContent;
      if(navigator.clipboard) navigator.clipboard.writeText(t);
      copyBtn.textContent='Copied'; setTimeout(function(){copyBtn.textContent='Copy';},1400);
    });
    setBowl();
  })();
})();

/* ---------- Tweaks: Gen-Z typeface picker ---------- */
(function(){
  var TWEAKS = /*EDITMODE-BEGIN*/{"fontset":"archivo"}/*EDITMODE-END*/;
  var FONTSETS = {
    archivo:   {label:'Archivo Black + Assistant', disp:"'Archivo Black',sans-serif",   body:"'Assistant',system-ui,sans-serif"},
    sora:      {label:'Sora + Inter',              disp:"'Sora',sans-serif",            body:"'Inter',system-ui,sans-serif"},
    poppins:   {label:'Poppins + Work Sans',       disp:"'Poppins',sans-serif",         body:"'Work Sans',system-ui,sans-serif"},
    fraunces:  {label:'Fraunces + Manrope',        disp:"'Fraunces',serif",             body:"'Manrope',system-ui,sans-serif"},
    jost:      {label:'Jost + DM Sans',            disp:"'Jost',sans-serif",            body:"'DM Sans',system-ui,sans-serif"},
    playfair:  {label:'Playfair Display + Poppins',disp:"'Playfair Display',serif",     body:"'Poppins',system-ui,sans-serif"},
    anton:     {label:'Anton + Work Sans',         disp:"'Anton',sans-serif",           body:"'Work Sans',system-ui,sans-serif"}
  };
  function applyFont(key){
    var f = FONTSETS[key] || FONTSETS.bold;
    document.documentElement.style.setProperty('--fdisp', f.disp);
    document.documentElement.style.setProperty('--fbody', f.body);
  }
  applyFont(TWEAKS.fontset);

  /* sliding-highlight nav */
  (function(){
    var wrap=document.getElementById('navLinks');
    var hl=document.getElementById('navHl');
    if(!wrap||!hl) return;
    var links=wrap.querySelectorAll('a');
    function moveTo(el){
      hl.style.opacity='1';
      hl.style.width=el.offsetWidth+'px';
      hl.style.transform='translateX('+el.offsetLeft+'px)';
    }
    links.forEach(function(a){ a.addEventListener('mouseenter',function(){ moveTo(a); }); });
    wrap.addEventListener('mouseleave',function(){ hl.style.opacity='0'; });
  })();

  // styles
  var st=document.createElement('style');
  st.textContent=".pm-tweaks{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:236px;background:#fff;color:#1a1714;border:1px solid rgba(0,0,0,.1);border-radius:14px;box-shadow:0 14px 44px rgba(0,0,0,.2);font-family:'JetBrains Mono',monospace;overflow:hidden}"+
    ".pm-tw-hd{display:flex;align-items:center;justify-content:space-between;padding:11px 10px 11px 14px;border-bottom:1px solid rgba(0,0,0,.08)}"+
    ".pm-tw-hd b{font-size:12px;letter-spacing:.05em;text-transform:uppercase}"+
    ".pm-tw-hd button{border:0;background:transparent;font-size:14px;cursor:pointer;color:#888;line-height:1}"+
    ".pm-tw-body{padding:13px 14px 15px;max-height:62vh;overflow-y:auto}"+
    ".pm-tw-sect{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#9a9a9a;margin-bottom:9px}"+
    ".pm-tw-opts{display:flex;flex-direction:column;gap:7px}"+
    ".pm-fopt{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 13px;border:1.5px solid rgba(0,0,0,.12);border-radius:11px;background:#fff;cursor:pointer;color:#1a1714}"+
    ".pm-fopt .nm{font-size:18px;text-transform:uppercase;letter-spacing:-.01em;line-height:1}"+
    ".pm-fopt .tag{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:#aaa}"+
    ".pm-fopt.on{border-color:#AF272F;background:#FFF1EA}"+
    ".pm-fopt.on .tag{color:#AF272F}";
  document.head.appendChild(st);

  // panel
  var panel=document.createElement('div');
  panel.className='pm-tweaks'; panel.style.display='none';
  var opts=Object.keys(FONTSETS).map(function(k){
    var f=FONTSETS[k];
    return '<div class="pm-fopt" data-k="'+k+'"><span class="nm" style="font-family:'+f.disp.replace(/"/g,"&quot;")+'">Aa</span><span class="tag">'+f.label+'</span></div>';
  }).join('');
  panel.innerHTML='<div class="pm-tw-hd"><b>Tweaks</b><button id="pmTwX" aria-label="Close">✕</button></div>'+
    '<div class="pm-tw-body"><div class="pm-tw-sect">Typeface</div><div class="pm-tw-opts">'+opts+'</div></div>';
  document.body.appendChild(panel);

  function mark(){
    panel.querySelectorAll('.pm-fopt').forEach(function(el){
      el.classList.toggle('on', el.dataset.k===TWEAKS.fontset);
    });
  }
  mark();
  panel.querySelectorAll('.pm-fopt').forEach(function(el){
    el.addEventListener('click',function(){
      TWEAKS.fontset=el.dataset.k; applyFont(TWEAKS.fontset); mark();
      try{ window.parent.postMessage({type:'__edit_mode_set_keys', edits:{fontset:TWEAKS.fontset}}, '*'); }catch(e){}
    });
  });
  panel.querySelector('#pmTwX').addEventListener('click',function(){
    panel.style.display='none';
    try{ window.parent.postMessage({type:'__edit_mode_dismissed'}, '*'); }catch(e){}
  });

  window.addEventListener('message',function(e){
    var t=e&&e.data&&e.data.type;
    if(t==='__activate_edit_mode') panel.style.display='block';
    else if(t==='__deactivate_edit_mode') panel.style.display='none';
  });
  try{ window.parent.postMessage({type:'__edit_mode_available'}, '*'); }catch(e){}
})();
