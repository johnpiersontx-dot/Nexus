/* NEXUS LEARNING + NEXUS ARCADE
   Static-site build: no backend, paid APIs, or account required.
   Change the Easter-egg phrase below before publishing.
*/
const SECRET_PHRASE = "ORBIT-47"; // Change this to your own phrase.
const $ = (selector) => document.querySelector(selector);
const views = {home:$("#home-view"), arcade:$("#arcade-view"), game:$("#game-view")};
const games = [
  {id:"space",title:"Space Shooter",category:"ACTION",filter:"action",emoji:"🚀",art:"art-space",description:"Pilot your ship, dodge incoming hazards, and fire to survive.",hint:"Move with ← → or A/D. Press Space to fire."},
  {id:"racer",title:"Pixel Racer",category:"RACING",filter:"racing",emoji:"🏎️",art:"art-race",description:"Steer through traffic, avoid collisions, and travel as far as you can.",hint:"Use ← → or A/D to change lanes."},
  {id:"survival",title:"Survival Zone",category:"SURVIVAL",filter:"survival",emoji:"🛡️",art:"art-survival",description:"Gather supplies and avoid roaming hazards for as long as possible.",hint:"Move with arrow keys or WASD. Avoid the red hazards."},
  {id:"adventure",title:"Adventure Quest",category:"ADVENTURE",filter:"adventure",emoji:"🧭",art:"art-adventure",description:"Jump between platforms, collect crystals, and reach the exit.",hint:"Move with ← → or A/D. Jump with ↑, W, or Space."},
  {id:"snake",title:"Neon Snake",category:"ARCADE",filter:"arcade",emoji:"🐍",art:"art-survival",description:"Guide your growing snake, collect glowing orbs, and avoid the walls and your tail.",hint:"Turn with the arrow keys or WASD. Collect orbs and don't hit yourself."},
  {id:"breakout",title:"Brick Breaker",category:"ARCADE",filter:"arcade",emoji:"🧱",art:"art-space",description:"Bounce the ball, clear the colorful brick wall, and keep it in play.",hint:"Move the paddle with ← → or A/D. Press Space to launch the ball."}
];
const lessons = [
  {title:"Mathematics: number patterns",subject:"Mathematics",desc:"Practice sequences and logical patterns."},
  {title:"Science: the solar system",subject:"Science",desc:"Explore planets, stars, and space science."},
  {title:"Geography: continents and oceans",subject:"Geography",desc:"Learn about Earth's major land and water features."},
  {title:"Technology: coding basics",subject:"Technology",desc:"Explore instructions, logic, and programming."}
];
function safeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function go(){const hash=location.hash.replace("#","")||"home";Object.values(views).forEach(v=>v.hidden=true);stopGame();if(hash==="arcade"){views.arcade.hidden=false;restoreArcadeSettings();renderGames();}else if(hash.startsWith("game/")){const id=hash.split("/")[1];const g=games.find(x=>x.id===id);if(g){views.game.hidden=false;setupGame(g);}else location.hash="#arcade";}else{views.home.hidden=false;}}
window.addEventListener("hashchange",go);
$("#site-search").addEventListener("submit",e=>{
  e.preventDefault();const raw=$("#search-input").value.trim();const normalized=raw.toLocaleUpperCase().replace(/\s+/g," ");
  if(normalized===SECRET_PHRASE.toLocaleUpperCase().replace(/\s+/g," ")){
    $("#arcade-reveal").hidden=false;$("#search-results").textContent="";$("#search-input").value="";location.hash="#arcade";return;
  }
  $("#arcade-reveal").hidden=true;
  const q=raw.toLowerCase();const matches=lessons.filter(x=>(x.title+" "+x.subject+" "+x.desc).toLowerCase().includes(q));
  $("#search-results").innerHTML=!q?"Enter a subject or lesson to search.":matches.length?matches.map(x=>`<div class="result-row"><b>${safeText(x.title)}</b><span>${safeText(x.desc)}</span></div>`).join(""):"No matching lessons found. Try mathematics, science, geography, or technology.";
});
$("#search-input").addEventListener("input",()=>{if($("#arcade-reveal").hidden===false)$("#arcade-reveal").hidden=true;});
document.querySelectorAll("[data-subject]").forEach(b=>b.addEventListener("click",()=>{$("#search-input").value=b.dataset.subject;$("#site-search").requestSubmit();}));
const STORAGE_PREFIX="nexus-v2-";
function readSaved(key,fallback){try{const value=localStorage.getItem(STORAGE_PREFIX+key);return value===null?fallback:JSON.parse(value);}catch{return fallback;}}
function writeSaved(key,value){try{localStorage.setItem(STORAGE_PREFIX+key,JSON.stringify(value));return true;}catch{return false;}}
function getFavorites(){const value=readSaved("favorites",[]);return Array.isArray(value)?value.filter(id=>games.some(g=>g.id===id)):[];}
function isFavorite(id){return getFavorites().includes(id);}
function toggleFavorite(id){const favorites=getFavorites();const next=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];writeSaved("favorites",next);renderGames();}
function best(id){const current=readSaved("best-"+id,null);if(current!==null)return Math.max(0,Number(current)||0);try{return Math.max(0,Number(localStorage.getItem("nexus-best-"+id))||0);}catch{return 0;}}
function saveBest(id,score){if(score>best(id))writeSaved("best-"+id,score);}
function restoreArcadeSettings(){const saved=readSaved("arcade-settings",{});if($("#game-search"))$("#game-search").value=typeof saved.search==="string"?saved.search:"";if($("#game-filter"))$("#game-filter").value=$("#game-filter").querySelector(`option[value="${CSS.escape(saved.filter||"all")}"]`)?saved.filter:"all";}
function saveArcadeSettings(){writeSaved("arcade-settings",{search:$("#game-search").value,filter:$("#game-filter").value});}
function renderGames(){const q=( $("#game-search")?.value||"").toLowerCase();const f=$("#game-filter")?.value||"all";const favorites=getFavorites();const list=games.filter(g=>(f==="all"||(f==="favorites"?favorites.includes(g.id):g.filter===f))&&(g.title+" "+g.description).toLowerCase().includes(q));$("#game-grid").innerHTML=list.map(g=>`<article class="game-card"><div class="game-art ${g.art}"><span>${g.emoji}</span></div><div class="game-card-body"><small>${g.category}</small><h3>${g.title}</h3><p>${g.description}</p><div class="game-card-bottom"><span class="best-mini">BEST: ${best(g.id)}</span><div class="game-card-actions"><button class="favorite-button ${favorites.includes(g.id)?"is-favorite":""}" data-favorite="${g.id}" aria-pressed="${favorites.includes(g.id)}">${favorites.includes(g.id)?"★ Saved":"☆ Favorite"}</button><button class="play-link" data-play="${g.id}">Play now →</button></div></div></div></article>`).join("")||"<p>No games match your search.</p>";document.querySelectorAll("[data-play]").forEach(b=>b.addEventListener("click",()=>location.hash="#game/"+b.dataset.play));document.querySelectorAll("[data-favorite]").forEach(b=>b.addEventListener("click",()=>toggleFavorite(b.dataset.favorite)));}
$("#game-search").addEventListener("input",()=>{saveArcadeSettings();renderGames();});$("#game-filter").addEventListener("change",()=>{saveArcadeSettings();renderGames();});

const quizzes={
 patterns:{title:"Number patterns",question:"What number comes next? 3, 6, 9, 12, ...",options:["13","14","15","18"],answer:2,explain:"The sequence increases by 3 each time, so the next number is 15."},
 space:{title:"Space knowledge",question:"Which planet is known for its prominent ring system?",options:["Mars","Saturn","Mercury","Venus"],answer:1,explain:"Saturn is famous for its bright and extensive ring system."},
 world:{title:"World facts",question:"Which is the largest ocean on Earth?",options:["Atlantic Ocean","Indian Ocean","Arctic Ocean","Pacific Ocean"],answer:3,explain:"The Pacific Ocean is the largest and deepest of Earth's ocean basins."}
};
let activeQuiz=null;
document.querySelectorAll("[data-quiz]").forEach(b=>b.addEventListener("click",()=>openQuiz(b.dataset.quiz)));
function openQuiz(id){activeQuiz=quizzes[id];$("#quiz-title").textContent=activeQuiz.title;$("#quiz-question").textContent=activeQuiz.question;$("#quiz-feedback").textContent="";$("#quiz-next").hidden=true;$("#quiz-options").innerHTML=activeQuiz.options.map((o,i)=>`<button data-answer="${i}">${safeText(o)}</button>`).join("");$("#quiz-options").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const n=Number(b.dataset.answer);$("#quiz-options").querySelectorAll("button").forEach(x=>x.disabled=true);b.classList.add(n===activeQuiz.answer?"correct":"wrong");$("#quiz-feedback").textContent=(n===activeQuiz.answer?"Correct! ":"Not quite. ")+activeQuiz.explain;if(n===activeQuiz.answer){const progress=readSaved("quiz-progress",{});progress[activeQuiz.title]=(progress[activeQuiz.title]||0)+1;writeSaved("quiz-progress",progress);}$("#quiz-next").hidden=false;}));$("#quiz-next").onclick=()=>$("#quiz-dialog").close();$("#quiz-dialog").showModal();}

let canvas,ctx,raf=null,game=null,keys={},score=0,frame=0,player={},objects=[],gameOver=false;
let snake=[],snakeDir={x:1,y:0},snakeNext={x:1,y:0},snakeFood={x:10,y:8},bricks=[],ball={x:400,y:365,vx:0,vy:0,r:8,stuck:true},paddle={x:350,w:100};
function setupGame(g){game=g;canvas=$("#game-canvas");ctx=canvas.getContext("2d");$("#game-title").textContent=g.title;$("#game-description").textContent=g.description;$("#control-hint").textContent=g.hint;$("#best-score").textContent=best(g.id);$("#current-score").textContent="0";$("#overlay-title").textContent="Ready to play?";$("#overlay-copy").textContent=g.hint;$("#start-game").textContent="Start game →";$("#game-overlay").classList.remove("hide");$("#start-game").onclick=startGame;$("#restart-game").onclick=startGame;drawBackdrop();}
function drawBackdrop(){if(!ctx)return;ctx.fillStyle="#080d1a";ctx.fillRect(0,0,800,450);for(let i=0;i<65;i++){ctx.fillStyle=`rgba(155,170,220,${(i%5+1)/12})`;ctx.fillRect((i*137)%800,(i*71)%450,2,2)}}
function startGame(){if(raf)cancelAnimationFrame(raf);keys={};score=0;frame=0;objects=[];gameOver=false;player={x:400,y:365,vx:0,vy:0,w:game.id==="racer"?34:26,h:game.id==="racer"?48:26,lane:1,ground:true};
  snake=[{x:8,y:8},{x:7,y:8},{x:6,y:8}];snakeDir={x:1,y:0};snakeNext={x:1,y:0};snakeFood={x:14,y:8};
  bricks=[];for(let row=0;row<5;row++)for(let col=0;col<10;col++)bricks.push({x:95+col*62,y:65+row*27,w:52,h:16,alive:true});
  ball={x:400,y:365,vx:0,vy:0,r:8,stuck:true};paddle={x:350,w:100};$("#current-score").textContent="0";$("#game-overlay").classList.add("hide");raf=requestAnimationFrame(loop);}
function stopGame(){if(raf)cancelAnimationFrame(raf);raf=null;keys={};}
window.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(e.key))e.preventDefault();keys[e.key]=true;});
window.addEventListener("keyup",e=>keys[e.key]=false);
document.querySelectorAll("[data-key]").forEach(b=>{const k=b.dataset.key;const down=e=>{e.preventDefault();keys[k]=true};const up=e=>{e.preventDefault();keys[k]=false};b.addEventListener("pointerdown",down);b.addEventListener("pointerup",up);b.addEventListener("pointerleave",up);});
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function text(t,x,y,size=16,color="#eaf0ff"){ctx.fillStyle=color;ctx.font=`600 ${size}px "DM Sans",sans-serif`;ctx.fillText(t,x,y)}
function addScore(n=1){score+=n;$("#current-score").textContent=score}
function finish(){if(gameOver)return;gameOver=true;saveBest(game.id,score);$("#best-score").textContent=best(game.id);$("#overlay-title").textContent="Round complete";$("#overlay-copy").textContent=`You scored ${score}. Your best is ${best(game.id)}.`;$("#start-game").textContent="Play again →";$("#game-overlay").classList.remove("hide");}
function loop(){if(gameOver||!game)return;frame++;drawBackdrop();if(game.id==="space")spaceLoop();if(game.id==="racer")racerLoop();if(game.id==="survival")survivalLoop();if(game.id==="adventure")adventureLoop();if(game.id==="snake")snakeLoop();if(game.id==="breakout")breakoutLoop();raf=requestAnimationFrame(loop);}
function spaceLoop(){
  if(keys.ArrowLeft||keys.a)player.x-=5;if(keys.ArrowRight||keys.d)player.x+=5;player.x=Math.max(20,Math.min(780,player.x));
  if(frame%38===0)objects.push({x:20+Math.random()*760,y:-25,r:12+Math.random()*8});
  if(keys[" "]&&frame%9===0)objects.push({x:player.x,y:player.y-25,r:4,shot:true});
  objects.forEach(o=>{o.y+=o.shot?-8:3.1; if(o.shot){const hit=objects.find(z=>!z.shot&&Math.abs(z.x-o.x)<18&&Math.abs(z.y-o.y)<18);if(hit){hit.dead=true;o.dead=true;addScore(10)}}else if(Math.abs(o.x-player.x)<22&&Math.abs(o.y-player.y)<23)finish();});
  objects=objects.filter(o=>!o.dead&&o.y<480&&o.y>-40);text("✦",player.x-10,player.y+8,27,"#9e91ff");text("WAVE "+(1+Math.floor(frame/500)),18,30,13,"#aeb9d2");
}
function racerLoop(){
  const lanes=[280,400,520];if((keys.ArrowLeft||keys.a)&&frame%9===0)player.lane=Math.max(0,player.lane-1);if((keys.ArrowRight||keys.d)&&frame%9===0)player.lane=Math.min(2,player.lane+1);
  rect(220,0,360,450,"#182235");rect(390,0,4,450,"#3b4a67");for(let y=(frame*5)%80-80;y<450;y+=80){rect(338,y,5,35,"#a7b1c8");rect(458,y,5,35,"#a7b1c8")}
  if(frame%48===0)objects.push({lane:Math.floor(Math.random()*3),y:-60});objects.forEach(o=>{o.y+=4+Math.min(4,frame/800);rect(lanes[o.lane]-16,o.y,32,48,"#e17b85");if(o.lane===player.lane&&o.y>345&&o.y<405)finish()});objects=objects.filter(o=>o.y<500);
  rect(lanes[player.lane]-17,350,34,52,"#7e8cff");rect(lanes[player.lane]-10,359,20,13,"#c5d3ff");if(frame%12===0)addScore(1);text("DISTANCE "+score,18,30,13);
}
function survivalLoop(){
  if(keys.ArrowLeft||keys.a)player.x-=3.4;if(keys.ArrowRight||keys.d)player.x+=3.4;if(keys.ArrowUp||keys.w)player.y-=3.4;if(keys.ArrowDown||keys.s)player.y+=3.4;player.x=Math.max(15,Math.min(785,player.x));player.y=Math.max(15,Math.min(435,player.y));
  if(frame%55===0)objects.push({x:Math.random()*800,y:Math.random()*450,r:13+Math.random()*5,v:1.1+Math.random()});
  objects.forEach(o=>{const a=player.x-o.x,b=player.y-o.y,d=Math.hypot(a,b)||1;o.x+=a/d*o.v;o.y+=b/d*o.v;if(d<23)finish()});rect(player.x-12,player.y-12,24,24,"#6ddbb4");if(frame%20===0)addScore(1);text("SURVIVE AS LONG AS YOU CAN",18,30,13);
}
function adventureLoop(){
  rect(0,390,800,60,"#26354b");const plats=[{x:80,y:330,w:140},{x:280,y:270,w:120},{x:470,y:210,w:120},{x:650,y:300,w:100}];plats.forEach(p=>rect(p.x,p.y,p.w,12,"#6575a2"));
  if((keys.ArrowLeft||keys.a))player.x-=3.4;if((keys.ArrowRight||keys.d))player.x+=3.4;
  if((keys.ArrowUp||keys.w||keys[" "])&&player.ground){player.vy=-10;player.ground=false}
  player.vy+=.48;player.y+=player.vy;player.x=Math.max(0,Math.min(780,player.x));
  const oldY=player.y-player.vy;player.ground=false;plats.forEach(p=>{if(player.x+12>p.x&&player.x-12<p.x+p.w&&oldY+13<=p.y&&player.y+13>=p.y&&player.vy>=0){player.y=p.y-13;player.vy=0;player.ground=true}});
  if(player.y>390){player.y=377;player.vy=0;player.ground=true}
  if(!player.crystal&&Math.abs(player.x-520)<24&&Math.abs(player.y-180)<30){player.crystal=true;addScore(25)}
  text("◆",520,185,22,player.crystal?"#4b5870":"#7ce5ed");rect(player.x-11,player.y-13,22,26,"#a18cff");if(player.x>735&&player.y>250){addScore(50);finish()}if(frame%60===0)addScore(1);text("COLLECT THE CRYSTAL, THEN REACH THE EXIT →",18,30,12);
}

function snakeLoop(){
  if(keys.ArrowLeft||keys.a)snakeNext={x:-1,y:0}; if(keys.ArrowRight||keys.d)snakeNext={x:1,y:0};
  if(keys.ArrowUp||keys.w)snakeNext={x:0,y:-1}; if(keys.ArrowDown||keys.s)snakeNext={x:0,y:1};
  if(frame%8===0){
    if(!(snakeNext.x===-snakeDir.x&&snakeNext.y===-snakeDir.y))snakeDir={...snakeNext};
    const head={x:snake[0].x+snakeDir.x,y:snake[0].y+snakeDir.y};
    if(head.x<0||head.x>=25||head.y<0||head.y>=14||snake.some(s=>s.x===head.x&&s.y===head.y)){finish();return;}
    snake.unshift(head);
    if(head.x===snakeFood.x&&head.y===snakeFood.y){addScore(10);snakeFood={x:Math.floor(Math.random()*25),y:Math.floor(Math.random()*14)};}else snake.pop();
  }
  rect(0,0,800,450,"#0b1720");
  for(let y=0;y<14;y++)for(let x=0;x<25;x++)rect(x*32,y*32,31,31,"#10232a");
  rect(snakeFood.x*32+8,snakeFood.y*32+8,16,16,"#ffd166");
  snake.forEach((s,i)=>rect(s.x*32+3,s.y*32+3,26,26,i===0?"#a4f4c5":"#48c99a"));
  text("ORBS "+score/10,18,30,13);
}
function breakoutLoop(){
  if(keys.ArrowLeft||keys.a)paddle.x-=7;if(keys.ArrowRight||keys.d)paddle.x+=7;paddle.x=Math.max(0,Math.min(800-paddle.w,paddle.x));
  if(keys[" "]&&ball.stuck){ball.stuck=false;ball.vx=3;ball.vy=-4;}
  if(ball.stuck){ball.x=paddle.x+paddle.w/2;ball.y=365;}else{
    ball.x+=ball.vx;ball.y+=ball.vy;if(ball.x<ball.r||ball.x>800-ball.r)ball.vx*=-1;if(ball.y<ball.r)ball.vy*=-1;
    if(ball.vy>0&&ball.y+ball.r>=370&&ball.y<390&&ball.x>=paddle.x&&ball.x<=paddle.x+paddle.w){ball.vy=-Math.abs(ball.vy);ball.vx=((ball.x-(paddle.x+paddle.w/2))/(paddle.w/2))*5;}
    for(const b of bricks){if(b.alive&&ball.x>b.x&&ball.x<b.x+b.w&&ball.y>b.y&&ball.y<b.y+b.h){b.alive=false;ball.vy*=-1;addScore(5);break;}}
    if(ball.y>455){finish();return;}if(bricks.every(b=>!b.alive)){finish();return;}
  }
  drawBackdrop();bricks.forEach((b,i)=>{if(b.alive)rect(b.x,b.y,b.w,b.h,["#8e86ff","#55c9df","#63d6a2","#f2b45f","#ed829b"][Math.floor(i/10)])});
  rect(paddle.x,375,paddle.w,12,"#a8b6ff");ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fillStyle="#fff1a8";ctx.fill();
  text("BRICKS LEFT "+bricks.filter(b=>b.alive).length,18,30,13);if(ball.stuck)text("PRESS SPACE TO LAUNCH",310,340,15);
}
go();
