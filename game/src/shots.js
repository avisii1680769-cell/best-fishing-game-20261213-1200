import {SPECIES} from './species.js';
import {landCatch,decideCatch} from './catch-log.js';
import {startFight} from './fight.js';
import {splash} from './lake.js';
// Reproducible playable snapshots. All portraits, UI and water use the live renderer.
export function loadShot(s,name){if(!['cover','cast','log-shop','night','1-cover','2-cast','3-log-shop','4-night'].includes(name))return false;name=name.replace(/^\d-/,'');s.mode='aim';s.hour=17.6;s.elapsed=8.1;s.wind=.42;for(const id of [0,1,2,4,3,6,9,8]){s.fish={species:SPECIES[id],x:800,y:480};s.combo=1;landCatch(s);decideCatch(s,true);}s.coins+=240;s.earnings+=240;s.gear.rod=1;s.gear.line=1;s.gear.reel=1;s.bait='moth';s.hour=17.6;s.noticeTime=0;s.particles=[];s.rings=[];s.bobber={x:905,y:489};s.zone=2;s.aim={x:1010,y:440};
if(name==='cover'){s.fish={species:SPECIES[11]};startFight(s);Object.assign(s.fish,{x:862,y:482,leap:104,distance:8.4,tension:.58,stamina:.35,run:.8,counter:true});s.phaseTime=5.2;s.combo=3;s.held=true;s.steer=-.8;s.noticeTime=0;splash(s,840,515,48,'#e3f0d4');splash(s,955,490,20,'#dbefe0');}
if(name==='cast'){s.hour=10.8;s.mode='charge';s.phaseTime=.9;s.power=.76;s.aim={x:820,y:443};s.zone=1;s.held=true;}
if(name==='log-shop'){s.panel='ledger';s.mode='aim';s.hour=18.2;}
if(name==='night'){s.hour=22.4;s.fish={species:SPECIES[13],x:840,y:470};s.combo=3;landCatch(s);s.mode='catch';s.catch.new=true;s.catch.record=true;s.catch.multiplier=3;s.particles=[];s.noticeTime=0;}
s.shot=name;return true;}
