import {createDay,lakeStep,timeName} from './lake.js';
import {castStep} from './cast.js';
import {fightStep} from './fight.js';
import {drawScene,drawFishing} from './render-scene.js';
import {drawHUD} from './render-hud.js';
import {bindInput} from './input.js';
import {loadShot} from './shots.js';
import {sound,setMute} from './audio.js';
const canvas=document.getElementById('lake'),ctx=canvas.getContext('2d',{alpha:false});
const query=new URLSearchParams(location.search);let state=createDay(Number(query.get('seed'))||721);
const input=bindInput(canvas,()=>state,()=>{const old=state;state=createDay((old.seed+7919)>>>0,old.day+1);state.mode='aim';state.muted=old.muted;state.reduced=old.reduced;setMute(state.muted);});
loadShot(state,query.get('shot'));
function update(dt){const s=state;if(s.paused||s.help||s.panel||s.shot)return;input.step(dt);lakeStep(s,dt);castStep(s,dt);if(s.mode==='fight')fightStep(s,dt);if(Math.floor(s.elapsed/13)!==Math.floor((s.elapsed-dt)/13)&&s.mode!=='title')sound(timeName(s)==='NIGHT'?'water':'bird');if(s.hour>=24&&!s.free&&!s.summaryShown&&s.mode==='aim'){s.mode='summary';s.summaryShown=true;s.held=false;}}
function render(){ctx.save();if(state.trauma&&!state.reduced){let n=state.trauma**2*7;ctx.translate(Math.sin(state.elapsed*71)*n,Math.cos(state.elapsed*53)*n);}drawScene(ctx,state);drawFishing(ctx,state);ctx.restore();const v=ctx.createRadialGradient(640,400,290,640,400,780);v.addColorStop(0,'#00000000');v.addColorStop(1,'#071b3255');ctx.fillStyle=v;ctx.fillRect(0,0,1280,800);drawHUD(ctx,state);}
let last=performance.now();function frame(now){const dt=Math.min((now-last)/1000,.04);last=now;update(dt);render();requestAnimationFrame(frame);}requestAnimationFrame(frame);
window.render_game_to_text=()=>JSON.stringify({coordinateSystem:'1280×800; origin top-left, x right, y down',seed:state.seed,day:state.day,mode:state.mode,panel:state.panel,paused:state.paused,help:state.help,muted:state.muted,phaseTime:+state.phaseTime.toFixed(3),hour:+state.hour.toFixed(2),time:timeName(state),zone:state.zone,aim:state.aim,power:state.power,bobber:state.bobber,waitDuration:state.waitDuration,fish:state.fish?{name:state.fish.species.name,run:state.fish.run,counter:state.fish.counter,distance:state.fish.distance,tension:state.fish.tension,stamina:state.fish.stamina,danger:state.fish.danger,slack:state.fish.slack}:null,catch:state.catch?{species:state.catch.species.name,weight:state.catch.weight,length:state.catch.length,value:state.catch.value,new:state.catch.new}:null,coins:state.coins,earnings:state.earnings,catches:state.catches,goodwill:state.goodwill,gear:state.gear,bait:state.bait,baits:state.baits,combo:state.combo,orders:state.orders,log:state.log,won:state.won,free:state.free,stats:state.stats,buttons:state.buttons.map((b,i)=>({id:b.id,index:i,x:b.x+b.w/2,y:b.y+b.h/2})),focus:state.focus});
window.advanceTime=ms=>{for(let n=Math.max(1,Math.round(ms/(1000/60)));n>0;n--)update(1/60);render();};
// Read-only state export plus deterministic stepping enables actual control-driven play-tests.
render();
