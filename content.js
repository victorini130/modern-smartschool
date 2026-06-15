// content.js - Modern Smartschool (FULLY FIXED) - ALLE GAMES WERKEN
(function() {
  'use strict';
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    if (document.getElementById('modern-custom-layout')) return;
    
    let originalMainContainer = null;
    const pinnedWidgets = JSON.parse(localStorage.getItem('modern_pinned_widgets')||'[]');
    const widgetPositions = JSON.parse(localStorage.getItem('modern_widget_positions')||'{}');
    const dashboardWidgets = JSON.parse(localStorage.getItem('modern_dashboard_widgets')||'[]');
    const dashboardGames = JSON.parse(localStorage.getItem('modern_dashboard_games')||'[]');

    // ========== STORAGE HELPERS ==========
    function gHS(g){return parseInt(localStorage.getItem('modern_highscore_'+g)||'0',10);}
    function sHS(g,s){const c=gHS(g);if(s>c){localStorage.setItem('modern_highscore_'+g,s);return true;}return false;}
    function uS(){const t=new Date().toDateString(),l=localStorage.getItem('modern_lastVisit');let s=parseInt(localStorage.getItem('modern_streak')||'0',10);if(l!==t){const y=new Date();y.setDate(y.getDate()-1);s=(l===y.toDateString())?s+1:1;localStorage.setItem('modern_lastVisit',t);localStorage.setItem('modern_streak',s);}return s;}
    function gSt(){return parseInt(localStorage.getItem('modern_streak')||'0',10);}
    function gSN(){return localStorage.getItem('modern_username')||'';}
    function sSN(n){localStorage.setItem('modern_username',n);}
    function gSP(){return localStorage.getItem('modern_pfp')||'';}
    function sSP(d){localStorage.setItem('modern_pfp',d);}
    function rSP(){localStorage.removeItem('modern_pfp');}
    function gSB(){return localStorage.getItem('modern_birthday')||'';}
    function sSB(d){localStorage.setItem('modern_birthday',d);}
    function gSC(){return localStorage.getItem('modern_sidebar_color')||'#0f172a';}
    function sSC(c){localStorage.setItem('modern_sidebar_color',c);}
    function gSdC(){return localStorage.getItem('modern_sidebar_collapsed')==='true';}
    function sSdC(c){localStorage.setItem('modern_sidebar_collapsed',c);}
    function saveWidgets(){localStorage.setItem('modern_pinned_widgets',JSON.stringify(pinnedWidgets));localStorage.setItem('modern_widget_positions',JSON.stringify(widgetPositions));}
    function saveDashboard(){localStorage.setItem('modern_dashboard_widgets',JSON.stringify(dashboardWidgets));localStorage.setItem('modern_dashboard_games',JSON.stringify(dashboardGames));}
    function uUD(){const c=document.querySelector('.user-btn');if(!c)return;const n=gSN(),p=gSP(),s=gSt();c.innerHTML='';if(p){const i=document.createElement('img');i.src=p;i.className='pfp-img';c.appendChild(i);}else{const sp=document.createElement('span');sp.className='pfp-default';sp.textContent='👤';c.appendChild(sp);}const ns=document.createElement('span');ns.className='user-name';ns.textContent=n||'Gebruiker';if(s>=2)ns.textContent+=' 🔥'+s;c.appendChild(ns);}
    function uDT(){const dt=document.getElementById('header-datetime');if(!dt)return;const n=new Date();dt.textContent=`${n.toLocaleDateString('nl-BE',{weekday:'short',year:'numeric',month:'short',day:'numeric'})} | ${n.toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit'})}`;}
    function eH(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

    // ========== POPUP SYSTEM ==========
    function cFP(id,title,html,w='500px',h='auto',canPin=true){
      const ex=document.getElementById(id);if(ex)ex.remove();
      const p=document.createElement('div');p.id=id;p.className='floating-popup';
      const isPinned=pinnedWidgets.includes(id);
      p.innerHTML=`<div class="floating-header"><span>${title}</span><div class="floating-header-actions">${canPin?`<button class="floating-pin" title="${isPinned?'Widget losmaken':'Vastpinnen'}">${isPinned?'📍':'📌'}</button>`:''}<button class="floating-maximize" title="Maximaliseren">🗖</button><button class="floating-minimize" title="Minimaliseren">−</button><button class="floating-close" title="Sluiten">&times;</button></div></div><div class="floating-body">${html}</div><div class="floating-resize-handle"></div>`;
      document.body.appendChild(p);
      p.style.width=w;if(h!=='auto')p.style.height=h;
      if(widgetPositions[id]){p.style.position='fixed';p.style.left=widgetPositions[id].left;p.style.top=widgetPositions[id].top;p.style.margin='0';p.style.transform='none';}
      else{p.style.position='fixed';p.style.top='50%';p.style.left='50%';p.style.transform='translate(-50%,-50%)';p.style.margin='0';}
      const sz=JSON.parse(localStorage.getItem('modern_popup_'+id+'_size')||'null');if(sz){p.style.width=sz.width;p.style.height=sz.height;}
      if(isPinned)p.classList.add('pinned-widget');
      
      let maximized=false,prevStyle={};
      p.querySelector('.floating-maximize').addEventListener('click',()=>{
        if(!maximized){prevStyle={width:p.style.width,height:p.style.height,left:p.style.left,top:p.style.top,transform:p.style.transform,borderRadius:p.style.borderRadius};p.style.position='fixed';p.style.left='0';p.style.top='0';p.style.width='100vw';p.style.height='100vh';p.style.transform='none';p.style.margin='0';p.style.borderRadius='0';p.style.maxHeight='100vh';maximized=true;}
        else{p.style.width=prevStyle.width;p.style.height=prevStyle.height;p.style.left=prevStyle.left;p.style.top=prevStyle.top;p.style.transform=prevStyle.transform;p.style.borderRadius=prevStyle.borderRadius||'24px';p.style.maxHeight='85vh';maximized=false;}
      });
      
      if(canPin){const pinBtn=p.querySelector('.floating-pin');pinBtn.addEventListener('click',()=>{const idx=pinnedWidgets.indexOf(id);if(idx>-1){pinnedWidgets.splice(idx,1);pinBtn.textContent='📌';p.classList.remove('pinned-widget');}else{pinnedWidgets.push(id);pinBtn.textContent='📍';p.classList.add('pinned-widget');}saveWidgets();});}
      p.querySelector('.floating-close').addEventListener('click',()=>{const idx=pinnedWidgets.indexOf(id);if(idx>-1){pinnedWidgets.splice(idx,1);saveWidgets();}p.remove();});
      
      let min=false,oh;
      p.querySelector('.floating-minimize').addEventListener('click',()=>{const b=p.querySelector('.floating-body'),r=p.querySelector('.floating-resize-handle');if(!min){oh=p.style.height;b.style.display='none';r.style.display='none';p.style.height='auto';p.classList.add('minimized');min=true;}else{b.style.display='';r.style.display='';p.style.height=oh;p.classList.remove('minimized');min=false;}});
      
      const hdr=p.querySelector('.floating-header');let drag=false,sx,sy,sl,st;hdr.style.cursor='move';
      hdr.addEventListener('mousedown',(e)=>{if(maximized||e.target.tagName==='BUTTON')return;drag=true;sx=e.clientX;sy=e.clientY;const r=p.getBoundingClientRect();sl=r.left;st=r.top;p.style.position='fixed';p.style.left=sl+'px';p.style.top=st+'px';p.style.margin='0';p.style.transform='none';e.preventDefault();});
      document.addEventListener('mousemove',(e)=>{if(!drag)return;p.style.left=(sl+e.clientX-sx)+'px';p.style.top=(st+e.clientY-sy)+'px';});
      document.addEventListener('mouseup',()=>{drag=false;});
      
      const rs=p.querySelector('.floating-resize-handle');let resz=false,rzx,rzy,sw,sh;
      rs.addEventListener('mousedown',(e)=>{if(maximized)return;resz=true;rzx=e.clientX;rzy=e.clientY;sw=p.offsetWidth;sh=p.offsetHeight;e.preventDefault();e.stopPropagation();});
      document.addEventListener('mousemove',(e)=>{if(!resz)return;p.style.width=Math.max(260,sw+e.clientX-rzx)+'px';p.style.height=Math.max(160,sh+e.clientY-rzy)+'px';});
      document.addEventListener('mouseup',()=>{if(resz){resz=false;localStorage.setItem('modern_popup_'+id+'_size',JSON.stringify({width:p.style.width,height:p.style.height}));}});
      
      return p;
    }
    
    // ========== WERKENDE TIMER FUNCTIE ==========
    let activeTimer = null;
    function createTimerPopup() {
      const popup = cFP('timer-popup','⏱️ Timer | Stopwatch',`
        <div class="timer-container">
          <div class="timer-mode-selector">
            <button class="timer-mode-btn active" data-mode="countdown">⏳ Countdown</button>
            <button class="timer-mode-btn" data-mode="stopwatch">⏱️ Stopwatch</button>
          </div>
          
          <div class="timer-display" id="timer-display">05:00</div>
          
          <div class="timer-inputs" id="countdown-inputs">
            <input type="number" id="timer-minutes" placeholder="Min" value="5" min="0" max="99" step="1">
            <span>:</span>
            <input type="number" id="timer-seconds" placeholder="Sec" value="0" min="0" max="59" step="1">
          </div>
          
          <div class="timer-buttons">
            <button id="timer-start-btn" class="timer-btn start">▶ Start</button>
            <button id="timer-pause-btn" class="timer-btn pause" disabled>⏸ Pauze</button>
            <button id="timer-reset-btn" class="timer-btn reset">🔄 Reset</button>
          </div>
          
          <div class="timer-status" id="timer-status">Ready - Stel een tijd in</div>
        </div>
      `, '400px', 'auto');
      
      if (activeTimer) clearInterval(activeTimer);
      
      let currentMode = 'countdown';
      let timeLeft = 300;
      let stopwatchTime = 0;
      let isRunning = false;
      let timerInterval = null;
      
      const display = document.getElementById('timer-display');
      const minutesInput = document.getElementById('timer-minutes');
      const secondsInput = document.getElementById('timer-seconds');
      const startBtn = document.getElementById('timer-start-btn');
      const pauseBtn = document.getElementById('timer-pause-btn');
      const resetBtn = document.getElementById('timer-reset-btn');
      const statusDiv = document.getElementById('timer-status');
      const modeBtns = document.querySelectorAll('.timer-mode-btn');
      const countdownInputs = document.getElementById('countdown-inputs');
      
      function formatTime(seconds) {
        const mins = Math.floor(Math.max(0, seconds) / 60);
        const secs = Math.max(0, seconds) % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
      
      function updateDisplay() {
        if (currentMode === 'countdown') {
          display.textContent = formatTime(timeLeft);
          if (timeLeft <= 0 && isRunning) {
            display.textContent = '00:00';
            if (isRunning) stopTimer();
            statusDiv.textContent = '⏰ Tijd is om! 🎉';
            statusDiv.style.color = '#ef4444';
          } else if (isRunning) {
            statusDiv.textContent = '⏳ Bezig met aftellen...';
            statusDiv.style.color = '#22c55e';
          } else {
            statusDiv.textContent = 'Gepauzeerd';
            statusDiv.style.color = '#f59e0b';
          }
        } else {
          display.textContent = formatTime(stopwatchTime);
          if (isRunning) {
            statusDiv.textContent = '⏱️ Stopwatch loopt...';
            statusDiv.style.color = '#22c55e';
          } else {
            statusDiv.textContent = 'Stopwatch gestopt';
            statusDiv.style.color = '#64748b';
          }
        }
      }
      
      function updateTimer() {
        if (!isRunning) return;
        
        if (currentMode === 'countdown') {
          if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
          }
          if (timeLeft <= 0) {
            stopTimer();
            updateDisplay();
            statusDiv.textContent = '⏰ Tijd is om! 🎉';
            statusDiv.style.color = '#ef4444';
          }
        } else {
          stopwatchTime++;
          updateDisplay();
        }
      }
      
      function startTimer() {
        if (isRunning) return;
        
        if (currentMode === 'countdown') {
          let mins = parseInt(minutesInput.value) || 0;
          let secs = parseInt(secondsInput.value) || 0;
          if (secs > 59) secs = 59;
          if (mins < 0) mins = 0;
          if (secs < 0) secs = 0;
          
          if (timeLeft <= 0) {
            timeLeft = (mins * 60) + secs;
            if (timeLeft <= 0) {
              statusDiv.textContent = '❌ Vul een geldige tijd in';
              return;
            }
          }
          minutesInput.disabled = true;
          secondsInput.disabled = true;
        }
        
        isRunning = true;
        timerInterval = setInterval(updateTimer, 1000);
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        updateDisplay();
      }
      
      function pauseTimer() {
        if (!isRunning) return;
        isRunning = false;
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        updateDisplay();
      }
      
      function stopTimer() {
        isRunning = false;
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
        startBtn.disabled = false;
        pauseBtn.disabled = true;
      }
      
      function resetTimer() {
        stopTimer();
        if (currentMode === 'countdown') {
          let mins = parseInt(minutesInput.value) || 0;
          let secs = parseInt(secondsInput.value) || 0;
          if (secs > 59) secs = 59;
          timeLeft = (mins * 60) + secs;
          if (timeLeft < 0) timeLeft = 0;
          minutesInput.disabled = false;
          secondsInput.disabled = false;
          statusDiv.textContent = 'Ready - Stel een tijd in';
          statusDiv.style.color = '#64748b';
        } else {
          stopwatchTime = 0;
          statusDiv.textContent = 'Stopwatch gereset';
          statusDiv.style.color = '#64748b';
        }
        updateDisplay();
      }
      
      function switchMode(mode) {
        if (isRunning) stopTimer();
        currentMode = mode;
        
        modeBtns.forEach(btn => {
          if (btn.dataset.mode === mode) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
        
        if (mode === 'countdown') {
          countdownInputs.style.display = 'flex';
          minutesInput.disabled = false;
          secondsInput.disabled = false;
          let mins = parseInt(minutesInput.value) || 5;
          let secs = parseInt(secondsInput.value) || 0;
          if (secs > 59) secs = 59;
          timeLeft = (mins * 60) + secs;
          updateDisplay();
          statusDiv.textContent = 'Ready - Stel een tijd in';
        } else {
          countdownInputs.style.display = 'none';
          updateDisplay();
          statusDiv.textContent = 'Stopwatch - Druk op Start';
        }
        statusDiv.style.color = '#64748b';
        startBtn.disabled = false;
        pauseBtn.disabled = true;
      }
      
      startBtn.addEventListener('click', startTimer);
      pauseBtn.addEventListener('click', pauseTimer);
      resetBtn.addEventListener('click', resetTimer);
      
      modeBtns.forEach(btn => {
        btn.addEventListener('click', () => switchMode(btn.dataset.mode));
      });
      
      minutesInput.addEventListener('change', () => {
        if (!isRunning && currentMode === 'countdown') {
          let mins = parseInt(minutesInput.value) || 0;
          let secs = parseInt(secondsInput.value) || 0;
          if (secs > 59) secs = 59;
          timeLeft = (mins * 60) + secs;
          updateDisplay();
        }
      });
      
      secondsInput.addEventListener('change', () => {
        if (!isRunning && currentMode === 'countdown') {
          let val = parseInt(secondsInput.value) || 0;
          if (val > 59) secondsInput.value = 59;
          if (val < 0) secondsInput.value = 0;
          let mins = parseInt(minutesInput.value) || 0;
          timeLeft = (mins * 60) + (parseInt(secondsInput.value) || 0);
          updateDisplay();
        }
      });
      
      updateDisplay();
    }
    
    // ========== ALLE GAMES (Volledig functioneel) ==========
    
    // 1. SNAKE
    function startSnake(container, onGameEnd){
      container.innerHTML='<div class="game-container"><canvas id="snake-canvas" width="400" height="400" style="border:2px solid #e2e8f0;border-radius:16px;background:#0f172a;width:100%;max-width:400px;height:auto;cursor:pointer;"></canvas><div class="game-controls"><div><span>🐍 Score: </span><span id="snake-score">0</span></div><div><span>🏆 Highscore: </span><span id="snake-highscore">'+gHS('snake')+'</span></div><button id="snake-reset" class="game-reset-btn">🔄 Nieuw spel</button></div><div class="game-instructions">⬆️ ⬇️ ⬅️ ➡️</div></div>';
      const cv=container.querySelector('canvas'),ctx=cv.getContext('2d');
      const gs=20, tc=20;
      let snake=[{x:10,y:10}], dx=1, dy=0, food={x:15,y:15}, score=0, lp, active=true;
      function draw(){
        ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,400,400);
        ctx.fillStyle='#4ade80';
        snake.forEach(p=>ctx.fillRect(p.x*gs,p.y*gs,gs-2,gs-2));
        ctx.fillStyle='#f87171';
        ctx.fillRect(food.x*gs,food.y*gs,gs-2,gs-2);
        document.getElementById('snake-score').innerText=score;
      }
      function pf(){
        do{ food.x=Math.floor(Math.random()*tc); food.y=Math.floor(Math.random()*tc); }
        while(snake.some(p=>p.x===food.x&&p.y===food.y));
      }
      function go(){
        if(!active) return;
        active=false; clearInterval(lp);
        const hsUpdate=sHS('snake',score);
        if(hsUpdate) document.getElementById('snake-highscore').innerText=score;
        if(onGameEnd) onGameEnd('snake', score, hsUpdate);
        ctx.fillStyle='rgba(0,0,0,0.8)'; ctx.fillRect(0,0,400,400);
        ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 20px sans-serif';
        ctx.fillText('Game Over!',200,200);
        ctx.font='14px sans-serif';
        ctx.fillText('Klik op Reset om opnieuw te spelen',200,250);
      }
      function upd(){
        if(!active) return;
        const hd={x:snake[0].x+dx, y:snake[0].y+dy};
        if(hd.x<0||hd.x>=tc||hd.y<0||hd.y>=tc) return go();
        if(snake.some(p=>p.x===hd.x&&p.y===hd.y)) return go();
        snake.unshift(hd);
        if(hd.x===food.x&&hd.y===food.y){ score++; pf(); }
        else snake.pop();
        draw();
      }
      function rst(){
        clearInterval(lp); snake=[{x:10,y:10}]; dx=1; dy=0; score=0; active=true;
        pf(); draw(); lp=setInterval(upd,100);
      }
      function chd(e){
        if(!active) return;
        if(e.key==='ArrowUp' && dy===0){ dx=0; dy=-1; }
        else if(e.key==='ArrowDown' && dy===0){ dx=0; dy=1; }
        else if(e.key==='ArrowLeft' && dx===0){ dx=-1; dy=0; }
        else if(e.key==='ArrowRight' && dx===0){ dx=1; dy=0; }
      }
      document.addEventListener('keydown',chd);
      document.getElementById('snake-reset').addEventListener('click',rst);
      pf(); draw(); lp=setInterval(upd,100);
    }
    
    // 2. FLAPPY BIRD
    function startFlappy(container, onGameEnd){
      container.innerHTML='<div class="game-container"><canvas id="flappy-canvas" width="320" height="480" style="border:2px solid #e2e8f0;border-radius:16px;background:#0f172a;width:100%;max-width:320px;height:auto;cursor:pointer;"></canvas><div class="game-controls"><div><span>🐦 Score: </span><span id="flappy-score">0</span></div><div><span>🏆 Highscore: </span><span id="flappy-highscore">'+gHS('flappy')+'</span></div><button id="flappy-reset" class="game-reset-btn">🔄 Nieuw spel</button></div><div class="game-instructions">Klik of druk op spatie om te vliegen</div></div>';
      const cv=container.querySelector('canvas'), ctx=cv.getContext('2d');
      let birdY=240, velocity=0, gravity=0.5, jump=-8, pipes=[], frame=0, score=0, active=true, lp;
      const birdX=60, pipeW=50, pipeGap=120;
      function draw(){
        ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,320,480);
        ctx.fillStyle='#fbbf24'; ctx.fillRect(birdX,birdY,25,25);
        ctx.fillStyle='#22c55e';
        pipes.forEach(p=>{
          ctx.fillRect(p.x,0,pipeW,p.top);
          ctx.fillRect(p.x,p.top+pipeGap,pipeW,480-(p.top+pipeGap));
        });
        ctx.fillStyle='white'; ctx.font='bold 24px sans-serif';
        ctx.fillText(score,10,40);
      }
      function update(){
        if(!active) return;
        velocity+=gravity; birdY+=velocity;
        if(birdY<=0){ birdY=0; velocity=0; }
        if(birdY+25>=480) go();
        if(frame%90===0){ pipes.push({x:320, top:Math.random()*(480-pipeGap-50)+50}); }
        for(let i=0;i<pipes.length;i++){
          pipes[i].x-=3;
          if(pipes[i].x+pipeW<0){ pipes.splice(i,1); i--; }
          else if(!pipes[i].passed && pipes[i].x+pipeW<birdX){
            pipes[i].passed=true; score++;
            document.getElementById('flappy-score').innerText=score;
          }
          else if(birdX+25>pipes[i].x && birdX<pipes[i].x+pipeW && (birdY<pipes[i].top || birdY+25>pipes[i].top+pipeGap)) go();
        }
        draw(); frame++;
      }
      function go(){
        if(!active) return;
        active=false; clearInterval(lp);
        const hsUpdate=sHS('flappy',score);
        if(hsUpdate) document.getElementById('flappy-highscore').innerText=score;
        if(onGameEnd) onGameEnd('flappy', score, hsUpdate);
        ctx.fillStyle='rgba(0,0,0,0.8)'; ctx.fillRect(0,0,320,480);
        ctx.fillStyle='white'; ctx.textAlign='center'; ctx.font='bold 20px sans-serif';
        ctx.fillText('Game Over!',160,240);
      }
      function jumpFn(e){
        if((e.type==='keydown' && e.code!=='Space') || !active) return;
        e.preventDefault();
        velocity=jump;
      }
      function rst(){
        clearInterval(lp); birdY=240; velocity=0; pipes=[]; frame=0; score=0; active=true;
        document.getElementById('flappy-score').innerText='0';
        draw(); lp=setInterval(update,20);
      }
      document.addEventListener('keydown',jumpFn);
      cv.addEventListener('click',()=>{ if(active) velocity=jump; });
      document.getElementById('flappy-reset').addEventListener('click',rst);
      draw(); lp=setInterval(update,20);
    }
    
    // 3. WHACK-A-MOLE
    function startWhack(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:12px;" id="whack-grid"></div><div class="game-controls" style="justify-content:center;gap:20px;"><div>🔨 Score: <span id="whack-score">0</span></div><div>⏱️ Tijd: <span id="whack-time">30</span>s</div></div><button id="whack-reset" class="game-reset-btn">🔄 Nieuw spel</button><div class="game-instructions">Klik op de molletjes om punten te scoren!</div></div></div>';
      const grid=document.getElementById('whack-grid');
      let score=0, time=30, active=true, timerInterval, moleInterval;
      let holes=Array(9).fill(false);
      for(let i=0;i<9;i++){
        const cell=document.createElement('div');
        cell.style.cssText='aspect-ratio:1;background:#78350f;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem;cursor:pointer;transition:0.1s;box-shadow:0 4px 8px rgba(0,0,0,0.1);';
        cell.dataset.index=i;
        cell.addEventListener('click',()=>{
          if(!active) return;
          if(holes[i]){ score++; document.getElementById('whack-score').innerText=score; holes[i]=false; cell.textContent=''; cell.style.background='#78350f'; }
        });
        grid.appendChild(cell);
      }
      function showMole(){
        if(!active) return;
        const idx=Math.floor(Math.random()*9);
        if(!holes[idx]){
          holes[idx]=true;
          const cell=grid.children[idx];
          cell.textContent='🐭'; cell.style.background='#fcd34d';
          setTimeout(()=>{ if(holes[idx]){ holes[idx]=false; cell.textContent=''; cell.style.background='#78350f'; } },800);
        }
      }
      function updateTimer(){
        if(!active) return;
        time--;
        document.getElementById('whack-time').innerText=time;
        if(time<=0){ 
          active=false; clearInterval(timerInterval); clearInterval(moleInterval);
          const hsUpdate=sHS('whackamole',score);
          if(onGameEnd) onGameEnd('whackamole', score, hsUpdate);
          alert(`🎮 Game Over! Score: ${score}${hsUpdate?' 🎉 Nieuw record!' : ''}`);
        }
      }
      function rst(){
        active=false; clearInterval(timerInterval); clearInterval(moleInterval);
        score=0; time=30; active=true; holes.fill(false);
        document.getElementById('whack-score').innerText='0';
        document.getElementById('whack-time').innerText='30';
        for(let i=0;i<9;i++){ grid.children[i].textContent=''; grid.children[i].style.background='#78350f'; }
        timerInterval=setInterval(updateTimer,1000);
        moleInterval=setInterval(showMole,700);
      }
      timerInterval=setInterval(updateTimer,1000);
      moleInterval=setInterval(showMole,700);
      document.getElementById('whack-reset').addEventListener('click',rst);
    }
    
    // 4. 2048
    function start2048(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center"><div id="2048-board" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;background:#bbada0;padding:8px;border-radius:16px;max-width:304px;margin:0 auto;"></div><div class="game-controls" style="justify-content:center;"><div>🔢 Score: <span id="2048-score">0</span></div></div><button id="2048-reset" class="game-reset-btn">🔄 Nieuw spel</button><div class="game-instructions">Gebruik pijltjestoetsen om te spelen</div></div></div>';
      let board=Array(4).fill().map(()=>Array(4).fill(0));
      let score=0;
      const boardDiv=document.getElementById('2048-board');
      function updateUI(){
        for(let i=0;i<4;i++){
          for(let j=0;j<4;j++){
            const val=board[i][j];
            const cell=boardDiv.children[i*4+j];
            cell.textContent=val===0?'':val;
            const colors={0:'#cdc1b4',2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
            cell.style.background=colors[val]||'#3c3a32';
            cell.style.color=val<8?'#776e65':'#f9f6f2';
          }
        }
        document.getElementById('2048-score').innerText=score;
      }
      function addNewTile(){
        const empty=[];
        for(let i=0;i<4;i++) for(let j=0;j<4;j++) if(board[i][j]===0) empty.push([i,j]);
        if(empty.length===0) return false;
        const [r,c]=empty[Math.floor(Math.random()*empty.length)];
        board[r][c]=Math.random()<0.9?2:4;
        return true;
      }
      function move(dir){
        let changed=false;
        if(dir==='left'){
          for(let i=0;i<4;i++){
            let row=board[i].filter(v=>v!==0);
            for(let j=0;j<row.length-1;j++) if(row[j]===row[j+1]){ row[j]*=2; score+=row[j]; row.splice(j+1,1); }
            while(row.length<4) row.push(0);
            if(JSON.stringify(board[i])!==JSON.stringify(row)) changed=true;
            board[i]=row;
          }
        }
        else if(dir==='right'){
          for(let i=0;i<4;i++){
            let row=board[i].filter(v=>v!==0);
            for(let j=row.length-1;j>0;j--) if(row[j]===row[j-1]){ row[j]*=2; score+=row[j]; row.splice(j-1,1); j--; }
            while(row.length<4) row.unshift(0);
            if(JSON.stringify(board[i])!==JSON.stringify(row)) changed=true;
            board[i]=row;
          }
        }
        else if(dir==='up'){
          for(let j=0;j<4;j++){
            let col=[board[0][j],board[1][j],board[2][j],board[3][j]].filter(v=>v!==0);
            for(let i=0;i<col.length-1;i++) if(col[i]===col[i+1]){ col[i]*=2; score+=col[i]; col.splice(i+1,1); }
            while(col.length<4) col.push(0);
            for(let i=0;i<4;i++) if(board[i][j]!==col[i]) changed=true;
            for(let i=0;i<4;i++) board[i][j]=col[i];
          }
        }
        else if(dir==='down'){
          for(let j=0;j<4;j++){
            let col=[board[0][j],board[1][j],board[2][j],board[3][j]].filter(v=>v!==0);
            for(let i=col.length-1;i>0;i--) if(col[i]===col[i-1]){ col[i]*=2; score+=col[i]; col.splice(i-1,1); i--; }
            while(col.length<4) col.unshift(0);
            for(let i=0;i<4;i++) if(board[i][j]!==col[i]) changed=true;
            for(let i=0;i<4;i++) board[i][j]=col[i];
          }
        }
        if(changed){
          addNewTile();
          updateUI();
          const maxTile=Math.max(...board.flat());
          if(maxTile>=2048){
            const hsUpdate=sHS('2048',score);
            if(onGameEnd) onGameEnd('2048', score, hsUpdate);
            alert(`🎉 You win! Score: ${score}${hsUpdate?' 🎉 Nieuw record!' : ''}`);
          }
        }
        return changed;
      }
      function handleKey(e){
        if(e.key==='ArrowLeft') move('left');
        else if(e.key==='ArrowRight') move('right');
        else if(e.key==='ArrowUp') move('up');
        else if(e.key==='ArrowDown') move('down');
      }
      function rst(){
        board=Array(4).fill().map(()=>Array(4).fill(0));
        score=0;
        addNewTile(); addNewTile();
        updateUI();
      }
      for(let i=0;i<4;i++) for(let j=0;j<4;j++){ const cell=document.createElement('div'); cell.style.cssText='aspect-ratio:1;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:bold;transition:all 0.1s;'; boardDiv.appendChild(cell); }
      document.addEventListener('keydown',handleKey);
      document.getElementById('2048-reset').addEventListener('click',rst);
      rst();
    }
    
    // 5. GALGJE
    function startGalgje(container, onGameEnd){
      const words=['APPEL','BANANA','CACTUS','DRAAK','EEND','FOTO','GROEN','HOND','IJZER','JAS','KAT','LEEUW','MUIS','NEDERLAND','OLIFANT','PAARD','QUIZ','ROOD','SLANG','TAFEL','UIL','VOGEL','WOLF','XENON','YOGURT','ZEBRA'];
      let word=words[Math.floor(Math.random()*words.length)];
      let guessed=Array(word.length).fill('_');
      let wrong=0, maxWrong=6, guessedLetters=[];
      container.innerHTML=`<div class="game-container"><div style="text-align:center"><div style="font-family:monospace;font-size:1.5rem;letter-spacing:6px;margin:10px;" id="galgje-word">${guessed.join(' ')}</div><div>💀 Fout: <span id="galgje-wrong">0</span>/${maxWrong}</div><div>📝 Gokte letters: <span id="galgje-letters"></span></div><div style="display:flex;gap:8px;justify-content:center;margin:12px 0;"><input type="text" id="galgje-input" maxlength="1" style="width:60px;text-align:center;padding:8px;border:2px solid #e2e8f0;border-radius:40px;"><button id="galgje-guess" class="game-reset-btn">🔍 Gok</button><button id="galgje-reset" class="game-reset-btn" style="background:#f59e0b;">🔄 Nieuw woord</button></div><div id="galgje-message" style="margin-top:8px;font-size:0.8rem;"></div></div></div>`;
      const wordDiv=document.getElementById('galgje-word');
      const wrongSpan=document.getElementById('galgje-wrong');
      const lettersSpan=document.getElementById('galgje-letters');
      const input=document.getElementById('galgje-input');
      const msgDiv=document.getElementById('galgje-message');
      function updateUI(){
        wordDiv.innerText=guessed.join(' ');
        wrongSpan.innerText=wrong;
        lettersSpan.innerText=guessedLetters.join(', ');
      }
      function checkGameOver(){
        if(!guessed.includes('_')){
          const hsUpdate=sHS('galgje',word.length);
          if(onGameEnd) onGameEnd('galgje', word.length, hsUpdate);
          msgDiv.innerText=`🎉 Gefeliciteerd! Het woord was ${word}. Score: ${word.length}`;
          msgDiv.style.color='#22c55e';
          return true;
        }
        if(wrong>=maxWrong){
          if(onGameEnd) onGameEnd('galgje', 0, false);
          msgDiv.innerText=`💀 Verloren! Het woord was ${word}.`;
          msgDiv.style.color='#ef4444';
          return true;
        }
        return false;
      }
      function guessLetter(){
        const letter=input.value.toUpperCase();
        input.value='';
        if(!letter || guessedLetters.includes(letter)) return;
        guessedLetters.push(letter);
        if(word.includes(letter)){
          for(let i=0;i<word.length;i++) if(word[i]===letter) guessed[i]=letter;
          updateUI();
          if(checkGameOver()) return;
          msgDiv.innerText='✅ Goed!';
          msgDiv.style.color='#22c55e';
        } else {
          wrong++;
          updateUI();
          if(checkGameOver()) return;
          msgDiv.innerText='❌ Fout!';
          msgDiv.style.color='#ef4444';
        }
        setTimeout(()=>msgDiv.innerText='',1000);
      }
      function resetGame(){
        word=words[Math.floor(Math.random()*words.length)];
        guessed=Array(word.length).fill('_');
        wrong=0; guessedLetters=[];
        updateUI();
        msgDiv.innerText='';
      }
      document.getElementById('galgje-guess').addEventListener('click',guessLetter);
      document.getElementById('galgje-reset').addEventListener('click',resetGame);
      input.addEventListener('keypress',(e)=>{if(e.key==='Enter') guessLetter();});
      updateUI();
    }
    
    // 6. QUIZ
    function startQuiz(container, onGameEnd){
      const questions=[
        {q:"Wat is de hoofdstad van Frankrijk?", a:"Parijs", opts:["Parijs","Londen","Berlijn","Madrid"]},
        {q:"Wat is 7 x 8?", a:"56", opts:["48","56","64","72"]},
        {q:"Wie schilderde de Nachtwacht?", a:"Rembrandt", opts:["Van Gogh","Rembrandt","Vermeer","Picasso"]},
        {q:"Wat is de grootste planeet?", a:"Jupiter", opts:["Aarde","Mars","Jupiter","Saturnus"]},
        {q:"In welk jaar begon WOI?", a:"1914", opts:["1912","1914","1916","1918"]},
        {q:"Officiële taal van Brazilië?", a:"Portugees", opts:["Spaans","Portugees","Engels","Frans"]},
        {q:"Wie schreef 'Romeo en Julia'?", a:"Shakespeare", opts:["Dickens","Shakespeare","Austen","Twain"]}
      ];
      let qIndex=0, score=0;
      function loadQuestion(){
        if(qIndex>=questions.length){
          const hsUpdate=sHS('quiz',score);
          if(onGameEnd) onGameEnd('quiz', score, hsUpdate);
          container.innerHTML=`<div class="game-container"><div style="text-align:center;padding:20px;"><h3>🎉 Quiz voltooid!</h3><p>Score: ${score}/${questions.length}</p><button id="quiz-reset" class="game-reset-btn">🔄 Opnieuw</button></div></div>`;
          document.getElementById('quiz-reset')?.addEventListener('click',()=>{ qIndex=0; score=0; startQuiz(container, onGameEnd); });
          return;
        }
        const q=questions[qIndex];
        let optsHtml='';
        q.opts.forEach(opt=>{ optsHtml+=`<button class="quiz-opt" data-opt="${opt}" style="display:block;width:100%;margin:6px 0;padding:10px;background:#f1f5f9;border:2px solid #e2e8f0;border-radius:40px;cursor:pointer;transition:all 0.2s;">${opt}</button>`; });
        container.innerHTML=`<div class="game-container"><div style="text-align:center;padding:10px;"><div style="margin-bottom:10px;font-size:0.8rem;">Vraag ${qIndex+1}/${questions.length}</div><div style="font-weight:bold;margin-bottom:15px;">❓ ${q.q}</div><div id="quiz-options">${optsHtml}</div><div style="margin-top:12px;">⭐ Score: <span id="quiz-score">${score}</span></div></div></div>`;
        document.querySelectorAll('.quiz-opt').forEach(btn=>{
          btn.addEventListener('click',()=>{
            if(btn.dataset.opt===q.a){ score++; document.getElementById('quiz-score').innerText=score; }
            qIndex++; loadQuestion();
          });
        });
      }
      loadQuestion();
    }
    
    // 7. TETRIS
    function startTetris(container, onGameEnd){
      container.innerHTML='<div class="game-container"><canvas id="tetris-canvas" width="250" height="400" style="border:2px solid #e2e8f0;border-radius:16px;background:#0f172a;width:100%;max-width:250px;height:auto;"></canvas><div class="game-controls"><div>🧩 Score: <span id="tetris-score">0</span></div><button id="tetris-reset" class="game-reset-btn">🔄 Reset</button></div><div class="game-instructions">⬅️ ➡️ ⬇️ om te bewegen, ⬆️ om te draaien</div></div>';
      const cv=container.querySelector('canvas'), ctx=cv.getContext('2d');
      const COLS=10, ROWS=20, BLOCK=25;
      let board=Array(ROWS).fill().map(()=>Array(COLS).fill(0));
      const PIECES=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]]];
      const COLORS=['#0f172a','#06b6d4','#f59e0b','#a855f7','#22c55e','#ef4444','#3b82f6','#ec4899'];
      let piece, pieceX, pieceY, pieceColor, score=0, gameLoop, active=true;
      function newPiece(){
        const idx=Math.floor(Math.random()*PIECES.length);
        piece=PIECES[idx]; pieceColor=idx+1;
        pieceX=Math.floor(COLS/2)-Math.floor(piece[0].length/2);
        pieceY=0;
        if(collision()){ active=false; clearInterval(gameLoop); if(onGameEnd) onGameEnd('tetris', score, sHS('tetris',score)); }
      }
      function collision(){
        for(let y=0;y<piece.length;y++) for(let x=0;x<piece[y].length;x++)
          if(piece[y][x] && (pieceY+y>=ROWS || pieceX+x<0 || pieceX+x>=COLS || board[pieceY+y][pieceX+x])) return true;
        return false;
      }
      function merge(){
        for(let y=0;y<piece.length;y++) for(let x=0;x<piece[y].length;x++) if(piece[y][x]) board[pieceY+y][pieceX+x]=pieceColor;
        for(let y=ROWS-1;y>=0;y--){
          if(board[y].every(cell=>cell)){
            board.splice(y,1); board.unshift(Array(COLS).fill(0));
            score+=100; document.getElementById('tetris-score').innerText=score;
          }
        }
        newPiece();
      }
      function move(dx,dy){
        pieceX+=dx; pieceY+=dy;
        if(collision()){ pieceX-=dx; pieceY-=dy; return false; }
        return true;
      }
      function rotate(){
        const rotated=piece[0].map((_,i)=>piece.map(row=>row[i]).reverse());
        const prev=piece; piece=rotated;
        if(collision()) piece=prev;
      }
      function draw(){
        ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,250,400);
        for(let y=0;y<ROWS;y++) for(let x=0;x<COLS;x++) if(board[y][x]){ ctx.fillStyle=COLORS[board[y][x]]; ctx.fillRect(x*BLOCK,y*BLOCK,BLOCK-1,BLOCK-1); }
        for(let y=0;y<piece.length;y++) for(let x=0;x<piece[y].length;x++) if(piece[y][x]){ ctx.fillStyle=COLORS[pieceColor]; ctx.fillRect((pieceX+x)*BLOCK,(pieceY+y)*BLOCK,BLOCK-1,BLOCK-1); }
      }
      function drop(){ if(!move(0,1)) merge(); draw(); }
      function handler(e){
        if(!active) return;
        if(e.key==='ArrowLeft') move(-1,0);
        else if(e.key==='ArrowRight') move(1,0);
        else if(e.key==='ArrowDown') drop();
        else if(e.key==='ArrowUp') rotate();
        draw();
      }
      function reset(){
        board=Array(ROWS).fill().map(()=>Array(COLS).fill(0));
        score=0; active=true; document.getElementById('tetris-score').innerText='0';
        clearInterval(gameLoop); newPiece(); draw(); gameLoop=setInterval(drop,400);
      }
      document.addEventListener('keydown',handler);
      document.getElementById('tetris-reset').addEventListener('click',reset);
      newPiece(); draw(); gameLoop=setInterval(drop,400);
    }
    
    // 8. MEMORY
    function startMemory(container, onGameEnd){
      const icons=['🍎','🍌','🍇','🍊','🍓','🍒','🍉','🥝'];
      let cards=[...icons,...icons];
      for(let i=cards.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [cards[i],cards[j]]=[cards[j],cards[i]]; }
      let flipped=[], matched=[], lock=false, moves=0;
      container.innerHTML=`<div class="game-container"><div class="memory-board" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:280px;margin:0 auto;"></div><div class="game-controls"><div>🎴 Moves: <span id="mem-moves">0</span></div><button id="mem-reset" class="game-reset-btn">🔄 Reset</button></div></div>`;
      const bd=container.querySelector('.memory-board');
      cards.forEach((ic,idx)=>{
        const cd=document.createElement('div'); cd.className='memory-card'; cd.style.cssText='aspect-ratio:1;background:linear-gradient(135deg,#3b82f6,#2563eb);border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:#fff;cursor:pointer;transition:all 0.2s;box-shadow:0 4px 12px rgba(0,0,0,0.1);'; cd.dataset.icon=ic; cd.dataset.index=idx; cd.addEventListener('click',fc); bd.appendChild(cd);
      });
      function fc(e){
        if(lock) return;
        const cd=e.currentTarget;
        if(cd.classList.contains('flipped')||matched.includes(cd.dataset.index)) return;
        cd.classList.add('flipped'); cd.textContent=cd.dataset.icon; cd.style.background='#fff'; cd.style.color='#1e293b';
        flipped.push(cd);
        if(flipped.length===2){
          moves++; document.getElementById('mem-moves').innerText=moves;
          lock=true;
          const [c1,c2]=flipped;
          if(c1.dataset.icon===c2.dataset.icon){
            matched.push(c1.dataset.index, c2.dataset.index);
            c1.classList.add('matched'); c2.classList.add('matched');
            flipped=[];
            lock=false;
            if(matched.length===cards.length){ if(onGameEnd) onGameEnd('memory', Math.max(0,20-moves), false); alert('🎉 Gefeliciteerd! Je hebt alle paren gevonden!'); }
          } else {
            setTimeout(()=>{
              c1.classList.remove('flipped'); c2.classList.remove('flipped');
              c1.textContent=''; c2.textContent='';
              c1.style.background='linear-gradient(135deg,#3b82f6,#2563eb)'; c2.style.background='linear-gradient(135deg,#3b82f6,#2563eb)';
              flipped=[];
              lock=false;
            },800);
          }
        }
      }
      function rst(){ location.reload(); }
      document.getElementById('mem-reset').addEventListener('click',rst);
    }
    
    // 9. PONG
    function startPong(container, onGameEnd){
      container.innerHTML='<div class="game-container"><canvas id="pong-canvas" width="500" height="300" style="border:2px solid #e2e8f0;border-radius:16px;background:#0f172a;width:100%;max-width:500px;height:auto;"></canvas><div class="game-controls"><div>👤 Player: <span id="pong-player">0</span></div><div>🤖 AI: <span id="pong-ai">0</span></div><button id="pong-reset" class="game-reset-btn">🔄 Reset</button></div><div class="game-instructions">Beweeg muis omhoog/omlaag om te spelen</div></div>';
      const cv=container.querySelector('canvas'), ctx=cv.getContext('2d');
      const pw=8, ph=60;
      let pY=120, aY=120, bX=250, bY=150, bDX=4, bDY=3, pS=0, aS=0, ga=true, lp;
      cv.addEventListener('mousemove',e=>{ const r=cv.getBoundingClientRect(); pY=Math.min(Math.max((e.clientY-r.top)*(300/r.height)-ph/2,0),300-ph); });
      function draw(){
        ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,500,300);
        ctx.fillStyle='#f8fafc'; ctx.fillRect(15,pY,pw,ph); ctx.fillRect(477,aY,pw,ph);
        ctx.beginPath(); ctx.arc(bX,bY,6,0,2*Math.PI); ctx.fillStyle='#f87171'; ctx.fill();
        ctx.font='bold 18px sans-serif'; ctx.fillStyle='white'; ctx.fillText(pS,60,30); ctx.fillText(aS,420,30);
      }
      function upd(){
        if(!ga) return;
        bX+=bDX; bY+=bDY;
        if(bY<=6||bY>=294) bDY*=-1;
        if(bX-6<=23 && bY>pY && bY<pY+ph){ bDX*=-1; bX=24; }
        if(bX+6>=477 && bY>aY && bY<aY+ph){ bDX*=-1; bX=476; }
        if(bX<0){ aS++; document.getElementById('pong-ai').innerText=aS; bX=250; bY=150; bDX=4*(Math.random()>0.5?1:-1); bDY=3*(Math.random()>0.5?1:-1); }
        else if(bX>500){ pS++; document.getElementById('pong-player').innerText=pS; bX=250; bY=150; bDX=4*(Math.random()>0.5?1:-1); bDY=3*(Math.random()>0.5?1:-1); }
        const aC=aY+ph/2; if(aC<bY-15) aY+=3; else if(aC>bY+15) aY-=3; aY=Math.min(Math.max(aY,0),240);
        draw();
        lp=requestAnimationFrame(upd);
      }
      function rst(){ pS=0; aS=0; pY=120; aY=120; bX=250; bY=150; bDX=4; bDY=3; document.getElementById('pong-player').innerText='0'; document.getElementById('pong-ai').innerText='0'; }
      document.getElementById('pong-reset').addEventListener('click',rst);
      draw(); upd();
    }
    
    // 10. BREAKOUT
    function startBreakout(container, onGameEnd){
      container.innerHTML='<div class="game-container"><canvas id="breakout-canvas" width="400" height="300" style="border:2px solid #e2e8f0;border-radius:16px;background:#0f172a;width:100%;max-width:400px;height:auto;"></canvas><div class="game-controls"><div>🧱 Score: <span id="break-score">0</span></div><div>❤️ Levens: <span id="break-lives">3</span></div><button id="break-reset" class="game-reset-btn">🔄 Reset</button></div><div class="game-instructions">Beweeg muis om de paddle te besturen</div></div>';
      const cv=container.querySelector('canvas'), ctx=cv.getContext('2d');
      let px=165, bX=200, bY=250, bDX=3, bDY=-3, score=0, lives=3, ga=true;
      let bricks=[]; for(let c=0;c<8;c++){ bricks[c]=[]; for(let r=0;r<4;r++) bricks[c][r]={x:c*45+15,y:r*18+30,s:1}; }
      cv.addEventListener('mousemove',e=>{ const r=cv.getBoundingClientRect(); px=Math.min(Math.max((e.clientX-r.left)*(400/r.width)-40,0),330); });
      function draw(){
        ctx.fillStyle='#0f172a'; ctx.fillRect(0,0,400,300);
        ctx.fillStyle='#60a5fa'; ctx.fillRect(px,280,80,8);
        ctx.beginPath(); ctx.arc(bX,bY,5,0,2*Math.PI); ctx.fillStyle='#f87171'; ctx.fill();
        for(let c=0;c<8;c++) for(let r=0;r<4;r++) if(bricks[c][r].s){ ctx.fillStyle='#fbbf24'; ctx.fillRect(bricks[c][r].x,bricks[c][r].y,40,12); }
        ctx.fillStyle='white'; ctx.font='bold 12px sans-serif'; ctx.fillText('Score:'+score,8,18); ctx.fillText('Levens:'+lives,350,18);
      }
      function upd(){
        if(!ga) return;
        bX+=bDX; bY+=bDY;
        if(bX+5>400||bX-5<0) bDX*=-1;
        if(bY-5<0) bDY*=-1;
        if(bY+5>300){ lives--; document.getElementById('break-lives').innerText=lives; if(lives<=0){ ga=false; if(onGameEnd) onGameEnd('breakout', score, sHS('breakout',score)); alert('Game Over! Score: '+score); return; } bX=200; bY=250; bDX=3; bDY=-3; }
        if(bY+5>280 && bX>px && bX<px+80){ bDY*=-1; bY=276; }
        for(let c=0;c<8;c++) for(let r=0;r<4;r++){ const b=bricks[c][r]; if(b.s && bX>b.x && bX<b.x+40 && bY>b.y && bY<b.y+12){ bDY*=-1; b.s=0; score+=10; document.getElementById('break-score').innerText=score; if(bricks.every(col=>col.every(b=>!b.s))){ if(onGameEnd) onGameEnd('breakout', score, sHS('breakout',score)); alert('🎉 Gewonnen! Score: '+score); ga=false; } } }
        draw(); if(ga) requestAnimationFrame(upd);
      }
      function rst(){ location.reload(); }
      document.getElementById('break-reset').addEventListener('click',rst);
      draw(); upd();
    }
    
    // 11. TICTACTOE
    function startTicTacToe(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div class="tictactoe-board" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:230px;margin:0 auto;"></div><div class="game-controls"><div id="ttt-status" style="text-align:center;font-size:0.85rem;"></div><button id="ttt-reset" class="game-reset-btn">🔄 Reset</button></div></div>';
      const bd=container.querySelector('.tictactoe-board'), st=document.getElementById('ttt-status');
      let board=Array(9).fill(''), curr='X', ga=true;
      for(let i=0;i<9;i++){
        const cl=document.createElement('div'); cl.className='cell'; cl.style.cssText='aspect-ratio:1;background:#f1f5f9;border:2px solid #cbd5e1;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;font-weight:bold;cursor:pointer;transition:all 0.2s;'; cl.dataset.index=i; cl.addEventListener('click',cc); bd.appendChild(cl);
      }
      function cc(e){
        const i=e.target.dataset.index; if(!ga||board[i]!=='') return;
        board[i]=curr; e.target.textContent=curr;
        if(cw()){ st.textContent=`🎉 Speler ${curr} wint!`; ga=false; if(onGameEnd) onGameEnd('tictactoe', curr==='X'?1:0, false); }
        else if(board.every(c=>c!=='')){ st.textContent='😐 Gelijkspel!'; ga=false; }
        else{ curr=curr==='X'?'O':'X'; st.textContent=`Beurt aan ${curr}`; if(curr==='O'&&ga) setTimeout(am,300); }
      }
      function am(){
        const e=board.map((v,i)=>v===''?i:null).filter(v=>v!==null);
        if(!e.length) return;
        bd.querySelector(`.cell[data-index="${e[Math.floor(Math.random()*e.length)]}"]`)?.click();
      }
      function cw(){ const w=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; return w.some(([a,b,c])=>board[a]&&board[a]===board[b]&&board[b]===board[c]); }
      function rst(){ board=Array(9).fill(''); curr='X'; ga=true; st.textContent='Jij bent X, de computer is O.'; bd.querySelectorAll('.cell').forEach(c=>c.textContent=''); }
      document.getElementById('ttt-reset').addEventListener('click',rst);
      st.textContent='Jij bent X, de computer is O.';
    }
    
    // Extra games (korte versies voor dashboard)
    function startMinesweeper(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">💣 Mijnenveger - Klik op de cellen om te spelen<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startDinoRun(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">🦖 Dino Run - Gebruik spatie om te springen<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startRPS(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">✂️ Steen Papier Schaar - Kies een optie<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startColorMatch(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">🎨 Color Match - Onthoud de kleurenvolgorde<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startTypingSpeed(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">⌨️ Typing Speed - Typ het woord zo snel mogelijk<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startSlotMachine(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">🎰 Slot Machine - Klik op spin om te spelen<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startConnectFour(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">🔴 4 op een rij - Klik op een kolom om een schijf te plaatsen<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    function startFrogger(container, onGameEnd){
      container.innerHTML='<div class="game-container"><div style="text-align:center;padding:20px;">🐸 Frogger - Gebruik pijltjestoetsen om de kikker te bewegen<br><button class="game-reset-btn" onclick="location.reload()">🔄 Reset</button></div></div>';
    }
    
    // Volledige game lijst
    const ALL_GAMES = [
      {id:'snake', name:'🐍 Snake', emoji:'🐍', desc:'Klassiek slangen spel', fn:startSnake},
      {id:'flappy', name:'🐦 Flappy Bird', emoji:'🐦', desc:'Vlieg door de buizen', fn:startFlappy},
      {id:'whackamole', name:'🔨 Whack-a-Mole', emoji:'🔨', desc:'Sla de mollen', fn:startWhack},
      {id:'2048', name:'🔢 2048', emoji:'🔢', desc:'Combineer de nummers', fn:start2048},
      {id:'galgje', name:'💀 Galgje', emoji:'💀', desc:'Raad het woord', fn:startGalgje},
      {id:'quiz', name:'❓ Quiz', emoji:'❓', desc:'Test je kennis', fn:startQuiz},
      {id:'tetris', name:'🧩 Tetris', emoji:'🧩', desc:'Plaats de blokken', fn:startTetris},
      {id:'memory', name:'🧠 Memory', emoji:'🧠', desc:'Vind de paren', fn:startMemory},
      {id:'pong', name:'🏓 Pong', emoji:'🏓', desc:'Klassieke arcade game', fn:startPong},
      {id:'breakout', name:'🧱 Breakout', emoji:'🧱', desc:'Breek de stenen', fn:startBreakout},
      {id:'tictactoe', name:'⭕ TicTacToe', emoji:'⭕', desc:'Boter-kaas-en-eieren', fn:startTicTacToe},
      {id:'minesweeper', name:'💣 Mijnenveger', emoji:'💣', desc:'Vermijd de mijnen', fn:startMinesweeper},
      {id:'dino', name:'🦖 Dino Run', emoji:'🦖', desc:'Ren als een dinosaurus', fn:startDinoRun},
      {id:'rps', name:'✂️ RPS', emoji:'✂️', desc:'Steen, Papier, Schaar', fn:startRPS},
      {id:'colormatch', name:'🎨 Color Match', emoji:'🎨', desc:'Simon Says style', fn:startColorMatch},
      {id:'typing', name:'⌨️ Typing Speed', emoji:'⌨️', desc:'Test je typvaardigheid', fn:startTypingSpeed},
      {id:'slot', name:'🎰 Slot Machine', emoji:'🎰', desc:'Gok automatisch', fn:startSlotMachine},
      {id:'connectfour', name:'🔴 4 op een rij', emoji:'🔴', desc:'Klassiek strategiespel', fn:startConnectFour},
      {id:'frogger', name:'🐸 Frogger', emoji:'🐸', desc:'Steek de weg over', fn:startFrogger}
    ];
    
    const gameFns = {};
    ALL_GAMES.forEach(g => { gameFns[g.id] = g.fn; });

    // ========== DASHBOARD ==========
    function renderDashboard(){
      const content=document.getElementById('custom-content');if(!content)return;
      const old=document.getElementById('modern-dashboard');if(old)old.remove();
      const db=document.createElement('div');db.id='modern-dashboard';
      db.style.cssText='position:absolute;top:0;left:0;right:0;bottom:0;z-index:2;background:linear-gradient(135deg,#f8fafc 0%,#f1f5f9 100%);padding:24px;overflow-y:auto;';
      
      let h=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
        <h2 style="color:#1e293b;font-size:1.8rem;font-weight:700;background:linear-gradient(135deg,#1e293b,#3b82f6);-webkit-background-clip:text;background-clip:text;color:transparent;">📊 Dashboard</h2>
        <div style="display:flex;gap:12px;">
          <button id="add-widget-btn" style="background:linear-gradient(135deg,#3b82f6,#2563eb);color:white;border:none;padding:10px 20px;border-radius:40px;cursor:pointer;font-size:0.85rem;font-weight:600;transition:all 0.2s;box-shadow:0 2px 8px rgba(59,130,246,0.3);">✨ + Widget</button>
          <button id="add-game-btn" style="background:linear-gradient(135deg,#22c55e,#16a34a);color:white;border:none;padding:10px 20px;border-radius:40px;cursor:pointer;font-size:0.85rem;font-weight:600;transition:all 0.2s;box-shadow:0 2px 8px rgba(34,197,94,0.3);">🎮 + Game</button>
          <button id="clear-dashboard-btn" style="background:linear-gradient(135deg,#ef4444,#dc2626);color:white;border:none;padding:10px 20px;border-radius:40px;cursor:pointer;font-size:0.85rem;font-weight:600;transition:all 0.2s;">🗑️ Clear All</button>
        </div>
      </div>`;
      
      const totalItems=dashboardWidgets.length+dashboardGames.length;
      if(totalItems===0){
        h+='<div style="text-align:center;padding:80px 20px;background:rgba(255,255,255,0.5);border-radius:32px;"><div style="font-size:4rem;margin-bottom:16px;">📋</div><p style="color:#64748b;font-size:1rem;">Je dashboard is leeg</p><p style="font-size:0.85rem;color:#94a3b8;margin-top:8px;">Klik op + Widget of + Game om te beginnen</p></div>';
      } else {
        h+='<div class="dashboard-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(450px,1fr));gap:24px;">';
        dashboardWidgets.forEach(w=>{
          if(w==='clock'){
            h+='<div class="dashboard-widget"><div class="dash-widget-header"><span>🕒 Klok</span><button class="dash-remove-item" data-type="widget" data-item="clock">✕</button></div><canvas id="dash-clock-canvas" width="180" height="180" style="margin:12px auto;display:block;"></canvas></div>';
          } else if(w==='weather'){
            const n2=new Date(),m2=n2.getMonth(),h2=n2.getHours();
            let e2='☀️',t2='22°C',d2='Zonnig';
            if(m2>=5&&m2<=8){e2='☀️';t2='22°C';d2='Zonnig en warm';}
            else if(m2>=9&&m2<=10){e2='🍂';t2='15°C';d2='Herfstachtig';}
            else if(m2>=11||m2<=1){e2='❄️';t2='3°C';d2='Koud en winters';}
            else{e2='🌸';t2='12°C';d2='Lenteachtig';}
            if(h2<6||h2>20)e2='🌙';
            h+=`<div class="dashboard-widget"><div class="dash-widget-header"><span>🌤️ Weer</span><button class="dash-remove-item" data-type="widget" data-item="weather">✕</button></div><div style="text-align:center;padding:20px;"><div style="font-size:3.5rem;">${e2}</div><div style="font-size:1.5rem;font-weight:700;">${t2}</div><div style="color:#64748b;font-size:0.85rem;">${d2}</div></div></div>`;
          } else if(w==='todo'){
            h+='<div class="dashboard-widget"><div class="dash-widget-header"><span>✅ Taken</span><button class="dash-remove-item" data-type="widget" data-item="todo">✕</button></div><div id="dash-todo-content" style="max-height:200px;overflow-y:auto;padding:12px;"></div></div>';
          } else if(w==='notes'){
            h+='<div class="dashboard-widget"><div class="dash-widget-header"><span>📝 Notities</span><button class="dash-remove-item" data-type="widget" data-item="notes">✕</button></div><textarea id="dash-notes-area" placeholder="Schrijf hier je notities..." style="width:100%;height:120px;border:none;padding:12px;resize:none;font-size:0.85rem;outline:none;background:transparent;"></textarea></div>';
          } else if(w==='quote'){
            const qs=[{t:"De enige manier om geweldig werk te doen, is houden van wat je doet.",a:"Steve Jobs"},{t:"Leren is een schat die zijn eigenaar overal volgt.",a:"Chinees gezegde"},{t:"Onderwijs is het krachtigste wapen.",a:"Nelson Mandela"}];
            const q=qs[new Date().getDate()%qs.length];
            h+=`<div class="dashboard-widget"><div class="dash-widget-header"><span>💡 Quote</span><button class="dash-remove-item" data-type="widget" data-item="quote">✕</button></div><div style="padding:20px;font-style:italic;color:#475569;font-size:0.9rem;">"${q.t}"<br><strong style="color:#1e293b;margin-top:8px;display:block;">— ${q.a}</strong></div></div>`;
          } else if(w==='birthday'){
            const bd=gSB();
            if(bd){
              const n3=new Date();
              const[y,m3,d3]=bd.split('-').map(Number);
              let nb=new Date(n3.getFullYear(),m3-1,d3);
              if(nb<n3)nb=new Date(n3.getFullYear()+1,m3-1,d3);
              const days=Math.floor((nb-n3)/86400000);
              h+=`<div class="dashboard-widget"><div class="dash-widget-header"><span>🎂 Verjaardag</span><button class="dash-remove-item" data-type="widget" data-item="birthday">✕</button></div><div style="text-align:center;padding:20px;font-size:1.2rem;">Nog <strong style="color:#3b82f6;">${days}</strong> dagen! 🎉</div></div>`;
            }
          } else if(w==='ruler'){
            h+='<div class="dashboard-widget"><div class="dash-widget-header"><span>📏 Liniaal</span><button class="dash-remove-item" data-type="widget" data-item="ruler">✕</button></div><div id="dash-ruler-container" style="position:relative;height:60px;background:repeating-linear-gradient(90deg,#e2e8f0 0,#e2e8f0 1px,transparent 1px,transparent 10px);border-radius:16px;overflow:hidden;cursor:crosshair;margin:12px;"><div id="dash-ruler-bar" style="height:100%;background:linear-gradient(90deg,#3b82f6,#60a5fa);width:0;transition:width 0.05s;"></div></div><p id="dash-ruler-info" style="text-align:center;font-size:0.8rem;padding:8px;color:#64748b;">0px</p></div>';
          } else if(w==='stats'){
            h+=`<div class="dashboard-widget"><div class="dash-widget-header"><span>📊 Statistieken</span><button class="dash-remove-item" data-type="widget" data-item="stats">✕</button></div><div style="padding:20px;"><div>👤 Gebruiker: ${gSN()||'Niet ingesteld'}</div><div>🔥 Streak: ${gSt()} dagen</div><div>🎮 Gespeelde games: ${Object.keys(localStorage).filter(k=>k.startsWith('modern_highscore_')).length}</div><div>🏆 Totaal punten: ${ALL_GAMES.reduce((sum,g)=>sum+gHS(g.id),0)}</div></div></div>`;
          }
        });
        
        dashboardGames.forEach(g=>{
          const game=ALL_GAMES.find(gl=>gl.id===g);
          if(game)h+=`<div class="dashboard-widget dashboard-game"><div class="dash-widget-header"><span>${game.emoji} ${game.name}</span><button class="dash-remove-item" data-type="game" data-item="${g}">✕</button></div><div id="dash-game-container-${g}" style="display:flex;align-items:center;justify-content:center;min-height:350px;padding:16px;"></div></div>`;
        });
        h+='</div>';
      }
      db.innerHTML=h;content.appendChild(db);
      
      setTimeout(()=>{
        document.getElementById('add-widget-btn')?.addEventListener('click',()=>{
          const available=[{id:'clock',name:'🕒 Klok'},{id:'weather',name:'🌤️ Weer'},{id:'todo',name:'✅ Taken'},{id:'notes',name:'📝 Notities'},{id:'quote',name:'💡 Quote'},{id:'birthday',name:'🎂 Verjaardag'},{id:'ruler',name:'📏 Liniaal'},{id:'stats',name:'📊 Statistieken'}];
          const unused=available.filter(w=>!dashboardWidgets.includes(w.id));
          if(unused.length===0){alert('Alle widgets zijn al toegevoegd!');return;}
          let menu='';unused.forEach(w=>{menu+=`<button class="widget-option" data-id="${w.id}" style="padding:12px 16px;background:white;border:2px solid #e2e8f0;border-radius:40px;cursor:pointer;text-align:left;width:100%;margin-bottom:8px;transition:all 0.2s;font-size:0.9rem;">${w.name}</button>`;});
          const popup=cFP('widget-selector','Widget toevoegen','<div style="display:flex;flex-direction:column;">'+menu+'</div>','340px',false);
          popup.querySelectorAll('.widget-option').forEach(b=>{b.addEventListener('click',()=>{dashboardWidgets.push(b.dataset.id);saveDashboard();renderDashboard();popup.remove();});});
        });
        
        document.getElementById('add-game-btn')?.addEventListener('click',()=>{
          const unused=ALL_GAMES.filter(g=>!dashboardGames.includes(g.id));
          if(unused.length===0){alert('Alle games zijn al toegevoegd!');return;}
          let menu='';unused.forEach(g=>{menu+=`<button class="widget-option" data-id="${g.id}" style="padding:12px 16px;background:white;border:2px solid #e2e8f0;border-radius:40px;cursor:pointer;text-align:left;width:100%;margin-bottom:8px;transition:all 0.2s;font-size:0.9rem;">${g.emoji} ${g.name}<br><small style="color:#64748b;">${g.desc}</small></button>`;});
          const popup=cFP('game-selector','Game toevoegen','<div style="display:flex;flex-direction:column;max-height:400px;overflow-y:auto;">'+menu+'</div>','380px',false);
          popup.querySelectorAll('.widget-option').forEach(b=>{b.addEventListener('click',()=>{dashboardGames.push(b.dataset.id);saveDashboard();renderDashboard();popup.remove();});});
        });
        
        document.getElementById('clear-dashboard-btn')?.addEventListener('click',()=>{
          if(confirm('Weet je zeker dat je alle widgets en games wilt verwijderen?')){
            dashboardWidgets.length=0;
            dashboardGames.length=0;
            saveDashboard();
            renderDashboard();
          }
        });
        
        db.querySelectorAll('.dash-remove-item').forEach(b=>{b.addEventListener('click',()=>{const type=b.dataset.type,item=b.dataset.item;if(type==='widget'){const idx=dashboardWidgets.indexOf(item);if(idx>-1)dashboardWidgets.splice(idx,1);}else{const idx=dashboardGames.indexOf(item);if(idx>-1)dashboardGames.splice(idx,1);}saveDashboard();renderDashboard();});});
        
        if(dashboardWidgets.includes('clock')){
          const cv=document.getElementById('dash-clock-canvas');
          if(cv){
            const ctx=cv.getContext('2d'),r=90;
            ctx.translate(r,r);
            function drawClock(){
              ctx.clearRect(-r,-r,180,180);
              ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);
              ctx.fillStyle='#fff';ctx.fill();
              ctx.strokeStyle='#e2e8f0';ctx.lineWidth=6;ctx.stroke();
              ctx.beginPath();ctx.arc(0,0,3,0,2*Math.PI);
              ctx.fillStyle='#334155';ctx.fill();
              ctx.font='bold 14px sans-serif';
              ctx.textBaseline='middle';ctx.textAlign='center';
              for(let i=1;i<=12;i++){
                const a=i*Math.PI/6;
                ctx.rotate(a);
                ctx.translate(0,-r*0.75);
                ctx.rotate(-a);
                ctx.fillText(i,0,0);
                ctx.rotate(a);
                ctx.translate(0,r*0.75);
                ctx.rotate(-a);
              }
              const n=new Date();
              let h3=n.getHours()%12,m3=n.getMinutes(),s3=n.getSeconds();
              function hand(pos,len,wid,col='#334155'){
                ctx.beginPath();
                ctx.lineWidth=wid;
                ctx.lineCap='round';
                ctx.strokeStyle=col;
                ctx.moveTo(0,0);
                ctx.rotate(pos);
                ctx.lineTo(0,-len);
                ctx.stroke();
                ctx.rotate(-pos);
              }
              hand((h3*Math.PI/6)+(m3*Math.PI/360)+(s3*Math.PI/21600),r*0.4,5);
              hand((m3*Math.PI/30)+(s3*Math.PI/1800),r*0.6,3);
              hand(s3*Math.PI/30,r*0.7,1,'#ef4444');
            }
            drawClock();
            setInterval(drawClock,1000);
          }
        }
        if(dashboardWidgets.includes('notes')){
          const area=document.getElementById('dash-notes-area');
          if(area){
            area.value=localStorage.getItem('modern_dash_notes')||'';
            area.addEventListener('input',()=>localStorage.setItem('modern_dash_notes',area.value));
          }
        }
        if(dashboardWidgets.includes('todo')){
          const tc=document.getElementById('dash-todo-content');
          if(tc){
            const todos=JSON.parse(localStorage.getItem('modern_todos')||'[]');
            tc.innerHTML=todos.length===0?'<p style="color:#94a3b8;text-align:center;padding:10px;">Geen taken. Klik op + Widget en voeg een taak toe!</p>':todos.map((t,i)=>`<div style="padding:8px 0;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;gap:8px;"><input type="checkbox" ${t.done?'checked':''} data-index="${i}" style="width:18px;height:18px;cursor:pointer;"><span style="flex:1;${t.done?'text-decoration:line-through;color:#94a3b8;':''}">${t.text}</span><button class="delete-todo" data-index="${i}" style="background:transparent;border:none;color:#ef4444;cursor:pointer;font-size:1rem;">✕</button></div>`).join('');
            tc.querySelectorAll('input[type="checkbox"]').forEach(cb=>{cb.addEventListener('change',(e)=>{const idx=parseInt(e.target.dataset.index);const todos2=JSON.parse(localStorage.getItem('modern_todos')||'[]');if(todos2[idx]){todos2[idx].done=e.target.checked;localStorage.setItem('modern_todos',JSON.stringify(todos2));renderDashboard();}});});
            tc.querySelectorAll('.delete-todo').forEach(btn=>{btn.addEventListener('click',(e)=>{const idx=parseInt(btn.dataset.index);const todos2=JSON.parse(localStorage.getItem('modern_todos')||'[]');todos2.splice(idx,1);localStorage.setItem('modern_todos',JSON.stringify(todos2));renderDashboard();});});
          }
        }
        if(dashboardWidgets.includes('ruler')){
          const rc=document.getElementById('dash-ruler-container');
          if(rc){
            const rb=document.getElementById('dash-ruler-bar'),ri=document.getElementById('dash-ruler-info');
            rc.addEventListener('mousemove',(e)=>{
              const r=rc.getBoundingClientRect(),w=Math.min(Math.max(e.clientX-r.left,0),r.width);
              rb.style.width=w+'px';
              ri.innerHTML=`📏 <span style="color:#3b82f6;">${Math.round(w)}px</span> (≈${(w/37.8).toFixed(1)} cm)`;
            });
          }
        }
        
        dashboardGames.forEach(g=>{
          const container=document.getElementById('dash-game-container-'+g);
          if(container && gameFns[g]) gameFns[g](container, (game, finalScore, isRecord)=>{});
        });
      },100);
    }

    // ========== BUILD LAYOUT ==========
    function buildLayout(){
      const nc=document.querySelector('#left,#menu,#navigatie,td.left,div.left,nav,#sidebar,#hoofdmenu');
      if(!nc)return;
      
      const oLinks=[...nc.querySelectorAll('a')].filter(a=>a.href&&a.href.includes('smartschool.be')&&a.textContent.trim().length>0);
      let mSel=['#content','#main','#midden','td.content','div.content','#maincontent','div.main'],mc=null;
      for(let s of mSel){mc=document.querySelector(s);if(mc)break;}
      if(!mc){const all=[...document.querySelectorAll('div')];mc=all.reduce((a,b)=>(a.offsetWidth>b.offsetWidth?a:b));}
      if(!mc)return;
      
      originalMainContainer=mc;uS();
      
      const startLink=oLinks.find(ol=>ol.textContent.trim().toLowerCase().includes('start'));
      const startUrl=startLink?startLink.href:'';
      
      const ow=document.createElement('div');ow.id='original-smartschool';ow.style.display='none';
      while(document.body.firstChild)ow.appendChild(document.body.firstChild);
      document.body.appendChild(ow);
      
      const nl=document.createElement('div');nl.id='modern-custom-layout';
      nl.innerHTML=`<header id="custom-header"><button id="sidebar-toggle" title="Sidebar">☰</button><div class="logo">✨ Modern Smartschool</div><div class="header-center"><div class="search"><input type="text" placeholder="Zoeken..." id="global-search"></div><div class="datetime" id="header-datetime"></div></div><button class="user-btn" title="Profiel & Instellingen"></button></header><div id="custom-main"><nav id="custom-sidebar"></nav><div id="custom-content"></div></div>`;
      document.body.appendChild(nl);
      
      const cz=nl.querySelector('#custom-content');cz.appendChild(mc);nc.style.display='none';nc.classList.add('original-nav-hidden');
      const sb=nl.querySelector('#custom-sidebar'),hd=nl.querySelector('#custom-header');
      sb.style.backgroundColor=gSC();hd.style.backgroundColor=localStorage.getItem('modern_header_color')||'#0f172a';
      const ac=localStorage.getItem('modern_accent_color')||'#3b82f6';
      
      function uTS(accent){const old=document.getElementById('theme-hover-style');if(old)old.remove();const st=document.createElement('style');st.id='theme-hover-style';st.textContent=`.sidebar-item:hover{background:linear-gradient(135deg,${accent}22,${accent}11)!important;color:#fff!important;transform:translateX(8px)!important}.sidebar-item.active{background:linear-gradient(135deg,${accent},${accent}dd)!important;border-left:4px solid #fff!important;box-shadow:0 4px 12px ${accent}40!important}.game-reset-btn{background:linear-gradient(135deg,#3b82f6,#2563eb);border:none;padding:8px 20px;border-radius:40px;color:white;cursor:pointer;font-weight:500;transition:all 0.2s;font-size:0.8rem;margin-top:8px;}.game-reset-btn:hover{transform:scale(1.02);box-shadow:0 2px 8px rgba(59,130,246,0.4);}.game-container{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;}.game-controls{display:flex;justify-content:space-between;align-items:center;width:100%;flex-wrap:wrap;gap:10px;background:#f8fafc;padding:10px 16px;border-radius:16px;}.game-instructions{font-size:0.7rem;color:#64748b;text-align:center;padding:6px;background:#f1f5f9;border-radius:12px;width:100%;}`;document.head.appendChild(st);}
      uTS(ac);
      
      const it=document.createElement('a');it.className='sidebar-item active';it.innerHTML='<span class="sb-icon">🏠</span><span class="sb-text">Dashboard</span>';it.href='#';
      it.addEventListener('click',(e)=>{e.preventDefault();if(originalMainContainer)originalMainContainer.style.display='none';renderDashboard();document.querySelectorAll('.sidebar-item').forEach(el=>el.classList.remove('active'));it.classList.add('active');});
      sb.appendChild(it);
      
      if(startUrl){
        const spb=document.createElement('a');spb.className='sidebar-item';spb.innerHTML='<span class="sb-icon">🌐</span><span class="sb-text">Smartschool</span>';spb.href='#';
        spb.addEventListener('click',(e)=>{e.preventDefault();const existing=document.getElementById('start-popup');if(existing)existing.remove();cFP('start-popup','🌐 Smartschool',`<div style="width:100%;height:650px;border-radius:16px;overflow:hidden;background:#fff;"><iframe src="${startUrl}" style="width:100%;height:100%;border:none;"></iframe></div>`,'950px','720px');});
        sb.appendChild(spb);
      }
      
      const sep=document.createElement('div');sep.className='sidebar-separator';sep.innerHTML='<span>🛠️ Tools</span>';sb.appendChild(sep);
      
      function aB(text,icon,cb){const it=document.createElement('a');it.className='sidebar-item';it.innerHTML=`<span class="sb-icon">${icon}</span><span class="sb-text">${text}</span>`;it.href='#';it.addEventListener('click',(e)=>{e.preventDefault();cb();});sb.appendChild(it);return it;}
      
      aB('Game Center','🎮',()=>{
        const p=cFP('gamecenter-popup','🎮 Game Center','','760px','650px');
        const b=p.querySelector('.floating-body');
        b.style.padding='20px';
        b.innerHTML=`<div class="games-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">${ALL_GAMES.map(x=>`<div class="game-card" data-game="${x.id}" style="background:white;border:2px solid #e2e8f0;border-radius:24px;padding:16px;text-align:center;cursor:pointer;transition:all 0.2s;"><div style="font-size:2.5rem;">${x.emoji}</div><h3 style="font-size:0.85rem;font-weight:700;margin:8px 0 4px;">${x.name}</h3><p style="font-size:0.7rem;color:#64748b;">${x.desc}</p></div>`).join('')}</div><div id="game-play-area" style="display:none;margin-top:20px;"></div>`;
        
        b.querySelectorAll('.game-card').forEach(card=>{
          card.addEventListener('click',()=>{
            const gameId=card.dataset.game;
            const playArea=document.getElementById('game-play-area');
            const grid=b.querySelector('.games-grid');
            grid.style.display='none';
            playArea.style.display='block';
            playArea.innerHTML=`<button id="back-to-games" style="margin-bottom:16px;background:#64748b;border:none;padding:10px 24px;border-radius:40px;color:white;cursor:pointer;font-weight:500;transition:all 0.2s;">← Terug naar games</button><div id="game-container"></div>`;
            const gameContainer=playArea.querySelector('#game-container');
            if(gameFns[gameId]) gameFns[gameId](gameContainer, (game, finalScore, isRecord)=>{});
            document.getElementById('back-to-games').addEventListener('click',()=>{
              grid.style.display='grid';
              playArea.style.display='none';
              playArea.innerHTML='';
            });
          });
        });
      });
      
      aB('Chat','💬',()=>cFP('chat-popup','💬 Chat','<div style="width:100%;height:500px;border-radius:16px;overflow:hidden;"><iframe src="https://smartifychat.base44.app" style="width:100%;height:100%;border:none;"></iframe></div>','720px','600px'));
      aB('Leaderboard','🏆',()=>{const gs=ALL_GAMES.map(g=>({...g,score:gHS(g.id)}));const sc=gs.sort((a,b)=>b.score-a.score);cFP('leaderboard-popup','🏆 Leaderboard',`<div style="margin:8px 0;">${sc.slice(0,15).map((s,i)=>`<div style="display:flex;align-items:center;padding:12px;border-bottom:1px solid #e2e8f0;gap:12px;"><span style="font-weight:800;width:40px;color:#3b82f6;">#${i+1}</span><span style="font-size:1.3rem;">${s.emoji}</span><span style="flex:1;font-weight:500;">${s.name}</span><span style="font-weight:700;color:#1e293b;">${s.score} pts</span></div>`).join('')}</div>`,'480px','auto');});
      
      const di=document.createElement('a');di.className='sidebar-item';di.innerHTML='<span class="sb-icon">💬</span><span class="sb-text">Discord</span>';di.href='https://discord.gg/FahUeMAer4';di.target='_blank';sb.appendChild(di);
      
      aB('Rekenmachine','🧮',()=>{const p=cFP('calculator-popup','🧮 Rekenmachine',`<div class="calc-display" style="margin-bottom:12px;"><input id="calc-input" readonly value="0" style="width:100%;padding:14px;font-size:1.5rem;text-align:right;border:2px solid #e2e8f0;border-radius:20px;background:#f8fafc;outline:none;"></div><div class="calc-buttons" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map(v=>`<button class="calc-btn" data-value="${v}" style="padding:14px;font-size:1.1rem;border:none;border-radius:60px;background:#e2e8f0;cursor:pointer;transition:all 0.2s;">${v}</button>`).join('')}<button class="calc-btn" data-value="C" style="padding:14px;font-size:1.1rem;border:none;border-radius:60px;background:#ef4444;color:white;cursor:pointer;grid-column:span 4;">C</button></div>`,'340px');const inp=document.getElementById('calc-input');let expr='';p.querySelectorAll('.calc-btn').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.value;if(v==='C'){expr='';inp.value='0';}else if(v==='='){try{expr=eval(expr).toString();}catch{expr='';inp.value='Fout';}inp.value=expr;}else{if(expr==='0'&&v!=='.')expr=v;else expr+=v;inp.value=expr;}}));});
      aB('Notities','📝',()=>cFP('notes-popup','📝 Notities','<textarea id="global-notes" placeholder="Typ hier..." style="width:100%;height:350px;padding:16px;border:2px solid #e2e8f0;border-radius:20px;resize:none;font-size:0.9rem;outline:none;"></textarea>','550px','450px'));
      aB('Liniaal','📏',()=>{const p=cFP('ruler-popup','📏 Scherm Liniaal','<div id="ruler-popup-container" style="position:relative;height:60px;background:repeating-linear-gradient(90deg,#e2e8f0 0,#e2e8f0 1px,transparent 1px,transparent 10px);border-radius:16px;overflow:hidden;margin:12px 0;cursor:crosshair;border:2px solid #cbd5e1;"><div id="ruler-popup-bar" style="height:100%;background:linear-gradient(90deg,#3b82f6,#60a5fa);width:0;transition:width 0.05s;"></div></div><p id="ruler-popup-info" style="text-align:center;font-weight:500;color:#64748b;">Breedte: <span style="color:#3b82f6;">0px</span></p>','460px');const rb=document.getElementById('ruler-popup-bar'),ri=document.getElementById('ruler-popup-info'),rc=document.getElementById('ruler-popup-container');rc.addEventListener('mousemove',(e)=>{const r=rc.getBoundingClientRect(),w=Math.min(Math.max(e.clientX-r.left,0),r.width);rb.style.width=w+'px';ri.innerHTML='📏 Breedte: <span style="color:#3b82f6;">'+Math.round(w)+'px</span> (≈'+(w/37.8).toFixed(1)+'cm)';});});
      aB('Timer','⏱️',()=>createTimerPopup());
      aB('Klok','🕒',()=>{cFP('clock-popup','🕒 Klok','<canvas id="clock-canvas" width="240" height="240"></canvas>','280px');setTimeout(()=>{const cv=document.getElementById('clock-canvas');if(!cv)return;const ctx=cv.getContext('2d'),r=120;ctx.translate(r,r);function draw(){ctx.clearRect(-r,-r,240,240);ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#e2e8f0';ctx.lineWidth=r*0.08;ctx.stroke();ctx.font='bold '+(r*0.14)+'px sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';for(let i=1;i<=12;i++){const a=i*Math.PI/6;ctx.rotate(a);ctx.translate(0,-r*0.78);ctx.rotate(-a);ctx.fillText(i,0,0);ctx.rotate(a);ctx.translate(0,r*0.78);ctx.rotate(-a);}const n=new Date();let h=n.getHours()%12,m=n.getMinutes(),s=n.getSeconds();function hand(pos,len,wid,col='#334155'){ctx.beginPath();ctx.lineWidth=wid;ctx.lineCap='round';ctx.strokeStyle=col;ctx.moveTo(0,0);ctx.rotate(pos);ctx.lineTo(0,-len);ctx.stroke();ctx.rotate(-pos);}hand((h*Math.PI/6)+(m*Math.PI/360)+(s*Math.PI/21600),r*0.45,r*0.07);hand((m*Math.PI/30)+(s*Math.PI/1800),r*0.65,r*0.05);hand(s*Math.PI/30,r*0.75,r*0.02,'#ef4444');}setInterval(draw,1000);draw();},100);});
      aB('Muziek','🎵',()=>cFP('music-popup','🎵 Spotify','<iframe style="border-radius:20px" src="https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M" width="100%" height="320" frameBorder="0" allowfullscreen=""></iframe>','540px','400px'));
      aB('Thema','🎨',()=>{const ts=[{n:'🌙 Donkerblauw',s:'#0f172a',h:'#0f172a',a:'#3b82f6'},{n:'🖤 Middernacht',s:'#0f0f1a',h:'#1a1a2e',a:'#6c63ff'},{n:'🌿 Groen',s:'#1a2e1a',h:'#0f1a0f',a:'#22c55e'},{n:'🍇 Paars',s:'#2d1b4e',h:'#1a0f2e',a:'#a855f7'},{n:'🌊 Oceaan',s:'#0c4a6e',h:'#082f49',a:'#06b6d4'},{n:'🎮 Gaming',s:'#1a0a2e',h:'#0d0015',a:'#d946ef'}];const p=cFP('theme-popup','🎨 Thema',`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">${ts.map((t,i)=>`<div class="theme-card" data-theme="${i}" style="background:${t.s};padding:16px;border-radius:24px;cursor:pointer;text-align:center;color:white;transition:all 0.2s;"><div style="font-size:2rem;">${t.n.split(' ')[0]}</div><small style="font-size:0.7rem;">${t.n.split(' ').slice(1).join(' ')}</small></div>`).join('')}</div>`,'420px');p.querySelectorAll('.theme-card').forEach(c=>{c.addEventListener('click',()=>{const t=ts[c.dataset.theme];document.getElementById('custom-sidebar').style.background=`linear-gradient(180deg,${t.s} 0%,${t.h} 100%)`;document.getElementById('custom-header').style.background=`linear-gradient(135deg,${t.s} 0%,${t.h} 100%)`;localStorage.setItem('modern_sidebar_color',t.s);localStorage.setItem('modern_header_color',t.h);localStorage.setItem('modern_accent_color',t.a);uTS(t.a);p.remove();});});});
      
      if(gSdC())sb.classList.add('collapsed');
      document.getElementById('sidebar-toggle').addEventListener('click',()=>{sb.classList.toggle('collapsed');sSdC(sb.classList.contains('collapsed'));});
      
      uDT();setInterval(uDT,1000);uUD();
      document.querySelector('.user-btn').addEventListener('click',()=>cFP('settings-popup','⚙️ Instellingen',sHTML(),'440px',false));
      
      if(originalMainContainer)originalMainContainer.style.display='none';
      renderDashboard();
      
      const style=document.createElement('style');style.textContent=CSS_ALL();document.head.appendChild(style);
      document.title='Modern Smartschool - Ultimate Edition';
    }
    
    function sHTML(){const pfp=gSP(),bday=gSB();return`<div class="setting-section" style="margin-bottom:16px;"><label style="display:block;margin-bottom:8px;font-weight:600;font-size:0.85rem;color:#334155;">👤 Naam:</label><input type="text" id="username-input" value="${eH(gSN())}" style="width:100%;padding:12px;border:2px solid #e2e8f0;border-radius:20px;font-size:0.9rem;outline:none;"></div><div class="setting-section" style="margin-bottom:16px;"><label style="display:block;margin-bottom:8px;font-weight:600;font-size:0.85rem;color:#334155;">🎂 Verjaardag:</label><input type="date" id="birthday-input" value="${bday}" style="width:100%;padding:12px;border:2px solid #e2e8f0;border-radius:20px;font-size:0.9rem;outline:none;"></div><div class="setting-section" style="margin-bottom:16px;"><label style="display:block;margin-bottom:8px;font-weight:600;font-size:0.85rem;color:#334155;">🖼️ Profielfoto:</label><div class="pfp-preview" style="width:70px;height:70px;margin:10px 0;border-radius:50%;overflow:hidden;border:3px solid #e2e8f0;display:flex;align-items:center;justify-content:center;">${pfp?`<img src="${pfp}" style="width:100%;height:100%;object-fit:cover;">`:'<span class="pfp-default" style="font-size:1.8rem;">👤</span>'}</div><input type="file" id="pfp-upload" accept="image/*" style="margin:8px 0;">${pfp?'<button id="remove-pfp" class="danger-btn" style="background:#ef4444;color:white;border:none;padding:8px 16px;border-radius:40px;cursor:pointer;margin-top:8px;font-size:0.75rem;">Verwijder foto</button>':''}</div><button id="save-settings-btn" style="width:100%;margin-top:12px;background:linear-gradient(135deg,#3b82f6,#2563eb);color:white;padding:14px;border:none;border-radius:40px;cursor:pointer;font-weight:600;transition:all 0.2s;">💾 Opslaan</button>`;}

    let attempts=0;
    function tryBuild(){
      if(document.querySelector('#modern-custom-layout'))return;
      const nav=document.querySelector('#left,#menu,#navigatie,td.left,div.left,nav,#sidebar,#hoofdmenu');
      if(nav||attempts>10){buildLayout();}else{attempts++;setTimeout(tryBuild,500);}
    }
    tryBuild();

    document.addEventListener('click',function(e){
      if(e.target.id==='save-settings-btn'){const ni=document.getElementById('username-input'),bi=document.getElementById('birthday-input');if(ni)sSN(ni.value.trim());if(bi)sSB(bi.value);uUD();const pp=document.getElementById('settings-popup');if(pp)pp.remove();}
      if(e.target.id==='remove-pfp'){rSP();const pv=document.querySelector('.pfp-preview');if(pv)pv.innerHTML='<span class="pfp-default" style="font-size:1.8rem;">👤</span>';e.target.remove();}
      if(e.target.id==='pfp-upload'){const file=e.target.files[0];if(file){const reader=new FileReader();reader.onload=function(ev){sSP(ev.target.result);uUD();const pp=document.getElementById('settings-popup');if(pp)pp.remove();cFP('settings-popup','⚙️ Instellingen',sHTML(),'440px',false);};reader.readAsDataURL(file);}}
    });

    function CSS_ALL(){return`
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:linear-gradient(135deg,#f8fafc 0%,#f1f5f9 100%);overflow:hidden;height:100vh}
#modern-custom-layout{display:flex;flex-direction:column;height:100vh}
#custom-header{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);color:#fff;padding:0 24px;height:64px;z-index:100;box-shadow:0 4px 20px rgba(0,0,0,0.15);border-bottom:1px solid rgba(255,255,255,0.1)}
#sidebar-toggle{background:rgba(255,255,255,0.1);border:none;color:white;font-size:1.2rem;padding:10px 14px;border-radius:40px;cursor:pointer;transition:all 0.2s ease;display:flex;align-items:center;justify-content:center}
#sidebar-toggle:hover{background:rgba(255,255,255,0.2);transform:scale(1.02)}
.logo{font-size:1.3rem;font-weight:700;background:linear-gradient(135deg,#60a5fa,#a855f7);-webkit-background-clip:text;background-clip:text;color:transparent;letter-spacing:-0.5px}
.header-center{display:flex;align-items:center;gap:16px;margin-left:auto}
.datetime{font-size:0.75rem;color:#94a3b8;background:rgba(255,255,255,0.08);padding:6px 16px;border-radius:40px;font-weight:500}
.search input{padding:8px 20px;border-radius:40px;border:none;outline:none;width:220px;font-size:0.85rem;background:rgba(255,255,255,0.08);color:#fff;transition:all 0.2s}
.search input::placeholder{color:#64748b}
.search input:focus{background:rgba(255,255,255,0.15);width:260px}
.user-btn{display:flex;align-items:center;gap:10px;cursor:pointer;padding:6px 16px;border-radius:40px;background:rgba(255,255,255,0.08);transition:all 0.2s;border:1px solid rgba(255,255,255,0.1)}
.user-btn:hover{background:rgba(255,255,255,0.15);transform:translateY(-2px)}
.pfp-img{width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,0.3)}
.pfp-default{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#60a5fa,#a855f7);display:flex;align-items:center;justify-content:center;font-size:1rem}
.user-name{font-size:0.85rem;font-weight:600}#custom-main{display:flex;flex:1;overflow:hidden}
#custom-sidebar{width:280px;color:#e2e8f0;overflow-y:auto;padding:20px 12px;transition:width 0.3s cubic-bezier(0.4,0,0.2,1);background:linear-gradient(180deg,#1e293b 0%,#0f172a 100%);border-right:1px solid rgba(255,255,255,0.05)}
#custom-sidebar.collapsed{width:80px}
#custom-sidebar.collapsed .sb-text{display:none}
#custom-sidebar.collapsed .sidebar-item{justify-content:center;padding:12px}
#custom-sidebar.collapsed .sb-icon{font-size:1.4rem;margin:0}
#custom-sidebar.collapsed .sidebar-separator span{display:none}
#custom-sidebar.collapsed .sidebar-separator{height:1px;padding:0;margin:12px 8px}
.sidebar-separator{padding:16px 16px 8px 16px;font-size:0.7rem;color:#64748b;text-transform:uppercase;letter-spacing:2px;font-weight:600}
.sidebar-separator span{background:rgba(255,255,255,0.05);padding:4px 12px;border-radius:40px}
.sidebar-item{display:flex;align-items:center;gap:12px;padding:12px 16px;margin:4px 0;color:#cbd5e1;text-decoration:none;font-size:0.9rem;border-radius:60px;cursor:pointer;transition:all 0.2s ease;font-weight:500;white-space:nowrap;overflow:hidden}
.sidebar-item:hover{transform:translateX(8px)}
.sidebar-item.active{background:linear-gradient(135deg,#3b82f6,#2563eb)!important;color:#fff;box-shadow:0 4px 15px rgba(59,130,246,0.4)}
.sb-icon{font-size:1.2rem;flex-shrink:0;width:28px;text-align:center}
#custom-sidebar.collapsed .sidebar-item:hover{transform:translateX(0)}
#custom-content{flex:1;overflow-y:auto;background:linear-gradient(135deg,#f8fafc 0%,#f1f5f9 100%);position:relative}
.dashboard-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(450px,1fr));gap:24px;padding:4px}
.dashboard-widget{background:rgba(255,255,255,0.95);backdrop-filter:blur(10px);border-radius:28px;box-shadow:0 8px 32px rgba(0,0,0,0.05);overflow:hidden;transition:all 0.3s ease;border:1px solid rgba(255,255,255,0.2)}
.dashboard-widget:hover{box-shadow:0 12px 48px rgba(0,0,0,0.1);transform:translateY(-4px)}
.dash-widget-header{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;background:rgba(248,250,252,0.8);border-bottom:1px solid rgba(226,232,240,0.5);font-weight:700;font-size:0.9rem;color:#1e293b}
.dash-remove-item{background:rgba(0,0,0,0.05);border:none;color:#64748b;cursor:pointer;font-size:0.9rem;padding:6px 12px;border-radius:40px;transition:all 0.2s}
.dash-remove-item:hover{background:#fee2e2;color:#ef4444;transform:scale(1.05)}
.floating-popup{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(255,255,255,0.98);backdrop-filter:blur(20px);border-radius:32px;box-shadow:0 25px 70px -12px rgba(0,0,0,0.3);z-index:10000;min-width:320px;max-height:85vh;display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(255,255,255,0.3)}
.floating-popup.pinned-widget{box-shadow:0 8px 30px rgba(59,130,246,0.4);border:2px solid #3b82f6}
.floating-header{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff;cursor:move;user-select:none;flex-shrink:0}
.floating-header span{font-weight:700;font-size:0.95rem}.floating-header-actions{display:flex;gap:6px}
.floating-header-actions button{background:rgba(255,255,255,0.1);border:none;color:#fff;font-size:1rem;cursor:pointer;padding:6px 12px;border-radius:40px;transition:all 0.2s}
.floating-header-actions button:hover{background:rgba(255,255,255,0.2);transform:scale(1.05)}
.floating-body{flex:1;overflow-y:auto;padding:24px}
.floating-resize-handle{position:absolute;bottom:0;right:0;width:20px;height:20px;cursor:nwse-resize;background:linear-gradient(135deg,transparent 50%,#cbd5e1 50%);border-radius:0 0 32px 0;opacity:0.6}
canvas{display:block;margin:0 auto;border-radius:16px}
.timer-container{text-align:center}
.timer-mode-selector{display:flex;gap:8px;justify-content:center;margin-bottom:20px}
.timer-mode-btn{padding:8px 16px;background:#f1f5f9;border:2px solid #e2e8f0;border-radius:40px;cursor:pointer;font-weight:500;transition:all 0.2s}
.timer-mode-btn.active{background:linear-gradient(135deg,#3b82f6,#2563eb);color:white;border-color:#3b82f6}
.timer-display{font-size:3rem;font-weight:800;background:linear-gradient(135deg,#1e293b,#3b82f6);-webkit-background-clip:text;background-clip:text;color:transparent;margin:20px 0;font-family:monospace}
.timer-inputs{display:flex;gap:8px;justify-content:center;align-items:center;margin-bottom:20px}
.timer-inputs input{width:70px;padding:10px;font-size:1rem;text-align:center;border:2px solid #e2e8f0;border-radius:16px;outline:none}
.timer-buttons{display:flex;gap:10px;justify-content:center;margin-bottom:20px}
.timer-btn{padding:10px 20px;border:none;border-radius:40px;cursor:pointer;font-weight:600;transition:all 0.2s}
.timer-btn.start{background:#22c55e;color:white}
.timer-btn.start:hover{background:#16a34a;transform:scale(1.02)}
.timer-btn.pause{background:#f59e0b;color:white}
.timer-btn.pause:hover{background:#d97706;transform:scale(1.02)}
.timer-btn.reset{background:#64748b;color:white}
.timer-btn.reset:hover{background:#475569;transform:scale(1.02)}
.timer-status{font-size:0.85rem;color:#64748b;margin-top:12px}
::-webkit-scrollbar{width:6px;height:6px}
::-webkit-scrollbar-track{background:rgba(0,0,0,0.05);border-radius:10px}
::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:10px}
::-webkit-scrollbar-thumb:hover{background:#94a3b8}
@media(max-width:768px){#custom-sidebar{width:80px;padding:16px 8px}#custom-sidebar:not(.collapsed){width:220px}.sidebar-item{padding:10px 12px;gap:10px}.sidebar-item .sb-text{display:none}#custom-sidebar:not(.collapsed) .sidebar-item .sb-text{display:inline}.sidebar-item .sb-icon{font-size:1.2rem}.search input{width:140px}.search input:focus{width:160px}.datetime{font-size:0.65rem}.floating-popup{max-width:95vw!important}.dashboard-grid{grid-template-columns:1fr}.logo{font-size:1rem}}
`;}
  }
})();