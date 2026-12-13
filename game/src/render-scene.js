import {C,text,ellipse,line,path,rect} from './draw.js';
import {timeName,ZONES} from './lake.js';
import {drawFish} from './render-fish.js';
import {SPECIES} from './species.js';
import {lerp} from './rng.js';
const palettes={DAWN:['#839eae','#edd0ae','#4b777e','#204d5b'],NOON:['#7aa9bd','#e6dab5','#4e9e9e','#1d6172'],DUSK:['#696c98','#efb58e','#66868a','#244f62'],NIGHT:['#162943','#5a6480','#284e64','#102e47']};
function pine(c,x,y,h,color){path(c,[[x,y-h],[x-h*.27,y-h*.25],[x-h*.15,y-h*.25],[x-h*.34,y],[x+h*.34,y],[x+h*.15,y-h*.25],[x+h*.27,y-h*.25]],color);line(c,x,y-10,x,y+8,color,h*.055);}
function mountain(c,pts,color){path(c,pts,color);}
export function drawLantern(c,x,y,scale=1,lit=true){c.save();c.translate(x,y);c.scale(scale,scale);if(lit){const g=c.createRadialGradient(0,9,0,0,9,72);g.addColorStop(0,'#ffcb6955');g.addColorStop(1,'#ffcb6900');ellipse(c,0,9,72,72,g);}line(c,0,-28,0,-5,'#283d44',2);rect(c,-11,-6,22,31,5,lit?'#f5c574':'#bdb48a','#6f684e');line(c,-9,-8,9,-8,'#293c3c',4);line(c,-9,26,9,26,'#293c3c',3);line(c,0,-4,0,24,'#b1844c',1);line(c,-8,10,8,10,'#b1844c',1);c.restore();}
export function drawScene(c,s){const name=timeName(s),p=palettes[name],t=s.elapsed,night=name==='NIGHT';const sky=c.createLinearGradient(0,0,0,365);sky.addColorStop(0,p[0]);sky.addColorStop(1,p[1]);c.fillStyle=sky;c.fillRect(0,0,1280,800);
if(night){for(let i=0;i<60;i++)ellipse(c,(i*137.31)%1280,82+(i*37.4)%180,1+(i%3)*.35,1,'#ede7c688');ellipse(c,936,159,33,33,'#fff1c8');ellipse(c,949,149,31,31,p[0]);}else{const sun=c.createRadialGradient(925,215,4,925,215,130);sun.addColorStop(0,'#ffe6b1bb');sun.addColorStop(1,'#ffe6b100');ellipse(c,925,215,130,130,sun);ellipse(c,925,215,37,37,'#f9d7a8');}
// Atmospheric mountain layers, reflected below their shared shoreline.
mountain(c,[[0,348],[0,253],[100,179],[185,240],[328,100],[438,204],[552,146],[723,300],[845,210],[970,279],[1140,135],[1280,239],[1280,348]],night?'#34425d':'#9b9aaf');
mountain(c,[[0,350],[0,318],[176,221],[251,260],[392,154],[496,258],[583,222],[723,342],[904,246],[1050,313],[1192,236],[1280,292],[1280,350]],night?'#253c54':'#718997');
path(c,[[346,214],[392,154],[434,215],[403,203],[391,188],[371,214]],night?'#798793':'#d7c9bd');
mountain(c,[[0,360],[0,305],[100,290],[205,324],[344,278],[470,325],[601,289],[755,342],[897,307],[1037,329],[1150,292],[1280,320],[1280,360]],night?'#153849':'#456e75');
for(let i=0;i<100;i++){let x=i*13+Math.sin(i)*7,y=338+Math.sin(i*.23)*8;pine(c,x,y,15+(Math.sin(i*2.9)+1)*19,night?'#102f3f':'#2b555b');}
const water=c.createLinearGradient(0,348,0,800);water.addColorStop(0,p[2]);water.addColorStop(1,p[3]);c.fillStyle=water;c.fillRect(0,349,1280,451);
c.save();c.globalAlpha=.13;mountain(c,[[0,350],[1280,350],[1280,470],[1185,397],[1050,451],[911,385],[729,490],[590,407],[465,467],[390,377],[253,451],[157,394],[0,475]],'#142e4b');c.restore();
for(let i=0;i<85;i++){let y=355+(i*47.17)%445,x=(i*193.41+Math.sin(t*.3+i)*18)%1280,w=12+(i%7)*8;c.globalAlpha=.06+(i%4)*.025;line(c,x,y,x+w,y,p[1],1+(i%2));}c.globalAlpha=1;
for(let i=0;i<19;i++){const y=370+i*9,w=(8+i*4)*(night?.6:1);line(c,925-w/2+Math.sin(t+i)*11,y,925+w/2+Math.sin(t+i)*11,y,night?'#ddd7aa22':'#ffddb533',2);}
// Hand-drawn caustic strands; never a bitmap texture.
for(let i=0;i<16;i++){let x=370+i*66,y=560+Math.sin(i*3+t*.4)*37;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+15,y-15,x+32,y+18,x+58,y+2);c.strokeStyle='#b0e0cb10';c.lineWidth=2;c.stroke();}
for(let i=0;i<10;i++){let x=420+(i*179)%800+Math.sin(t*.35+i)*22,y=411+(i*49)%215;drawFish(c,SPECIES[i%14],x,y,27+i%4*13,Math.sin(i)*.14,true,t);}
if(night){for(let i=0;i<8;i++){let x=380+(i*137)%850,y=374+(i%3)*36;drawLantern(c,x,y,.33,true);}const g=c.createRadialGradient(1010,475,3,1010,475,180+s.gear.lantern*40);g.addColorStop(0,'#e8cd7530');g.addColorStop(1,'#e8cd7500');ellipse(c,1010,475,210,160,g);}
// Shore and reeds anchor the foreground.
path(c,[[0,539],[103,531],[199,575],[230,643],[170,800],[0,800]],night?'#143c40':'#315b4d');
for(let i=0;i<45;i++){let x=(i*47)%235,y=600+(i*17)%200,h=35+i%5*18;line(c,x,y,x+Math.sin(i)*25,y-h,night?'#31534b':'#64866a',2.5);if(i%3===0){line(c,x+Math.sin(i)*25,y-h+9,x+Math.sin(i)*25,y-h-9,'#a18a56',5);}}
for(let i=0;i<14;i++){let x=1040+(i*69)%230,y=570+(i*37)%140;ellipse(c,x,y+4,24,6,'#123f4a77');c.beginPath();c.ellipse(x,y,23+i%3*3,9,0,.25,Math.PI*2-.2);c.lineTo(x,y);c.fillStyle=night?'#295849':'#568671';c.fill();line(c,x,y,x-15,y-3,'#8eac7a55');if(i%4===0){path(c,[[x-7,y-3],[x-6,y-18],[x,y-10],[x+7,y-17],[x+10,y-2]],'#e9bea5');ellipse(c,x+2,y-4,4,3,'#e8c268');}}
// Pier in perspective, with individually edged boards and nail heads.
path(c,[[0,641],[245,526],[378,572],[364,800],[0,800]],'#253b3c');path(c,[[0,630],[242,520],[365,560],[354,800],[0,800]],'#8c7059');
for(let i=0;i<11;i++){let y=537+i*26;path(c,[[0,Math.min(800,y+91)],[246,y],[362,y+36],[359,y+57],[0,Math.min(800,y+117)]],i%2?'#a08465':'#967858','#5e5549',1);line(c,197,y+29,325,y+53,'#c6a47a66',1);ellipse(c,334,y+40,2,1.2,'#4d4a3c');}
for(const [x,y] of [[119,642],[351,584]]){path(c,[[x-10,y],[x+8,y-5],[x+13,y+117],[x-7,y+119]],'#624e40');ellipse(c,x,y,13,6,'#baa078');line(c,x+2,y+12,x+4,y+105,'#c2a47b55',2);}
// Child keeper: boots, coat, scarf, hat, hands, and a real rod.
ellipse(c,264,588,45,12,'#213d4166');path(c,[[237,544],[257,545],[258,583],[235,585]],'#293a45');path(c,[[268,545],[286,540],[293,581],[271,584]],'#293a45');rect(c,229,578,30,11,4,'#3b3e3a');rect(c,270,577,32,11,4,'#3b3e3a');
path(c,[[235,479],[278,478],[292,548],[229,553]],'#d19b6b','#644c49',2);path(c,[[236,480],[252,498],[278,478],[282,495],[263,512],[235,495]],'#668f83');path(c,[[251,497],[267,501],[260,540],[249,529]],'#7aa18e');ellipse(c,260,456,27,30,'#e6bb8b');path(c,[[231,457],[228,436],[253,425],[282,436],[287,458],[274,449],[269,438],[247,442],[240,459]],'#3b3b3c');ellipse(c,273,456,2,3,'#343e40');path(c,[[221,438],[238,421],[275,420],[299,441]],'#d7b976');ellipse(c,260,438,44,8,'#c9ab70');ellipse(c,258,427,26,12,'#dfc285');line(c,239,437,280,437,'#56766b',4);
path(c,[[278,490],[305,507],[328,484],[337,493],[310,528],[281,517]],'#d49e72','#72584c',2);ellipse(c,332,488,9,8,'#efc79b');
const tension=s.mode==='fight'?s.fish.tension:.18;const tip={x:397+tension*77+s.steer*25,y:329+tension*80};s.rodTip=tip;c.beginPath();c.moveTo(314,520);c.quadraticCurveTo(350,322,tip.x,tip.y);c.strokeStyle='#172e34';c.lineWidth=7;c.stroke();c.beginPath();c.moveTo(315,517);c.quadraticCurveTo(351,323,tip.x,tip.y);c.strokeStyle='#d1b47c';c.lineWidth=3;c.stroke();ellipse(c,320,508,10,11,'#b9aa7a');ellipse(c,320,508,5,6,'#405a57');
// Lantern mast and warm pools of light on the boards.
line(c,93,635,93,405,'#3d4140',8);c.beginPath();c.moveTo(92,408);c.quadraticCurveTo(95,385,125,397);c.strokeStyle='#3d4140';c.lineWidth=5;c.stroke();drawLantern(c,125,424,1.05,name!=='NOON');
for(let i=0;i<7;i++){const x=31+i*52,y=684+i*12;line(c,x,y,x+10,y+3,'#534b3b',2);}
if(!night){for(let i=0;i<4;i++){let x=(t*7+i*213)%1250,y=175+Math.sin(t*.4+i)*26;c.beginPath();c.moveTo(x-6,y);c.quadraticCurveTo(x-2,y-5,x,y);c.quadraticCurveTo(x+4,y-6,x+9,y-1);c.strokeStyle='#3e626b';c.lineWidth=1.6;c.stroke();}let x=488+Math.sin(t)*32,y=559+Math.cos(t*1.7)*15;line(c,x-8,y,x+8,y,'#bad5ae',2);line(c,x,y-5,x,y+5,'#9dc9c0',1);}
// Strung festival lanterns frame the sky without obscuring the action.
c.beginPath();c.moveTo(0,110);c.quadraticCurveTo(640,201,1280,106);c.strokeStyle='#2d485565';c.lineWidth=1.3;c.stroke();for(let i=0;i<11;i++){let x=35+i*121,y=117+40*Math.sin(x/1280*Math.PI);drawLantern(c,x,y,.42,name==='DUSK'||night);}
}
export function drawFishing(c,s){let tip=s.rodTip,t=s.elapsed;if(['aim','charge'].includes(s.mode)){const a=s.aim;c.setLineDash([3,10]);c.beginPath();c.moveTo(tip.x,tip.y);c.quadraticCurveTo((tip.x+a.x)/2,205,a.x,a.y);c.strokeStyle='#f7e8b9b0';c.lineWidth=2;c.stroke();c.setLineDash([]);c.beginPath();c.ellipse(a.x,a.y,37+Math.sin(t*3)*3,13,0,0,Math.PI*2);c.strokeStyle='#f3d18a';c.lineWidth=2;c.stroke();line(c,a.x-10,a.y,a.x+10,a.y,'#f3d18a');line(c,a.x,a.y-6,a.x,a.y+6,'#f3d18a');}
if(['cast','wait','bite','fight','landing','escape'].includes(s.mode)){let end=s.mode==='cast'?s.flight:s.bobber;if(['fight','landing'].includes(s.mode)){const f=s.fish,angle=-.10-Math.sin(s.phaseTime*3)*.07,reach=(f.species.shape==='eel'?148:['long','saint'].includes(f.species.shape)?125:106)*250/220,endX=f.x+Math.cos(angle)*reach,endY=f.y-f.leap+Math.sin(angle)*reach;end={x:endX,y:endY};if(s.mode==='landing')end={x:lerp(endX,385,Math.min(1,s.phaseTime)),y:lerp(endY,490,Math.min(1,s.phaseTime))};}
c.beginPath();c.moveTo(tip.x,tip.y);const sag=s.mode==='fight'?(1-s.fish.tension)*55:40;c.quadraticCurveTo((tip.x+end.x)/2,(tip.y+end.y)/2+sag,end.x,end.y);c.strokeStyle='#fff1c7';c.lineWidth=s.mode==='fight'?2.2:1.4;c.stroke();
if(s.mode==='wait'){let approach=Math.min(1,s.phaseTime/s.waitDuration);drawFish(c,s.fish.species,end.x+(1-approach)*195,end.y+17+Math.sin(t*2)*5,45+approach*30,-.08,true,t);}
if(['wait','bite','cast'].includes(s.mode)){let b=end,dip=s.mode==='bite'?10:Math.sin(t*4)*3;ellipse(c,b.x,b.y+7,15,4,'#12394455');line(c,b.x,b.y-15+dip,b.x,b.y+5+dip,'#e7dcb1',2);ellipse(c,b.x,b.y-3+dip,5,8,'#e99472');ellipse(c,b.x,b.y+2+dip,5,4,'#e8d7aa');if(s.mode==='bite'){ellipse(c,b.x,b.y-64,25,25,'#f1c177');text(c,'!',b.x,b.y-53,33,'#173a41','serif','center');}else if(s.phaseTime>s.waitDuration-1.2)text(c,'···',b.x,b.y-35,33,'#f3d99c','serif','center');}}
if(s.mode==='fight'||s.mode==='landing'){let f=s.fish,x=f.x,y=f.y-f.leap;ellipse(c,f.x,f.y+36,135,18,'#102f4444');const glow=c.createRadialGradient(x,y,0,x,y,190);glow.addColorStop(0,f.species.color+'30');glow.addColorStop(1,f.species.color+'00');ellipse(c,x,y,190,130,glow);let k=s.mode==='landing'?Math.min(1,s.phaseTime):0;drawFish(c,f.species,lerp(x,390,k),lerp(y,480,k),250+k*35,-.10-Math.sin(s.phaseTime*3)*.07,false,t);c.beginPath();c.ellipse(f.x,f.y+38,108,17,0,Math.PI*.1,Math.PI*.96);c.strokeStyle='#d5ede3bb';c.lineWidth=3;c.stroke();}
if(s.mode==='escape'&&s.fish){drawFish(c,s.fish.species,s.bobber.x+s.phaseTime*180,s.bobber.y+20,65,.1,true,t);}
for(const r of s.rings){c.beginPath();c.ellipse(r.x,r.y,r.radius,r.radius*.26,0,0,Math.PI*2);c.strokeStyle=`rgba(216,239,217,${r.life*.37})`;c.lineWidth=1.5;c.stroke();}for(const p of s.particles){c.globalAlpha=Math.min(1,p.life*2);ellipse(c,p.x,p.y,p.r,p.r*1.4,p.color);}c.globalAlpha=1;
}
