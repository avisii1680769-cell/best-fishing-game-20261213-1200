// Original lake fauna: shape, palette, ecology and fight behaviour are data.
export const SPECIES=[
 ['Reed Whisker','common','#c4ad61','#6a864b',0,'crumb',0.2,1.1,15,'stubborn','long'],
 ['Pebble Skipper','common','#9db7b2','#567f88',1,'crumb',0.3,1.4,19,'dasher','round'],
 ['Honeyfin','common','#edb452','#bc7248',0,'crumb',0.4,1.8,23,'circler','round'],
 ['Lily Sail','uncommon','#b3d69d','#487a69',3,'moth',0.8,2.4,38,'circler','sail'],
 ['Copper Darter','common','#d98c64','#74485c',1,'worm',0.5,2.1,29,'dasher','long'],
 ['Glass Minnow','common','#b7e6de','#69a6b8',3,'crumb',0.1,0.7,16,'dasher','long'],
 ['Pineback','uncommon','#82ab88','#335a59',0,'worm',1.2,3.8,47,'stubborn','spike'],
 ['Cloud Koi','uncommon','#f2e2bd','#c47c6b',3,'moth',1.0,4.0,51,'circler','round'],
 ['Velvet Diver','uncommon','#a594ba','#545a8d',2,'worm',1.8,4.8,62,'diver','long'],
 ['Sundrop Perch','rare','#f6cf73','#b36b49',1,'moth',2.2,5.8,89,'dasher','spike'],
 ['Orchid Ray','rare','#d9a9c9','#7b668f',3,'moth',2.8,7.2,110,'circler','ray'],
 ['Ember Crown','rare','#f3ab6d','#a44e50',2,'worm',3.5,9.4,145,'diver','crown'],
 ['Moonlace Eel','rare','#a1dce3','#507fac',2,'moth',2.5,8.6,130,'dasher','eel'],
 ['The Lantern Saint','legendary','#b4f7df','#e9bf70',2,'moth',8.0,16.5,360,'diver','saint']
].map((a,id)=>({id,name:a[0],rarity:a[1],color:a[2],fin:a[3],zone:a[4],bait:a[5],min:a[6],max:a[7],value:a[8],pattern:a[9],shape:a[10],time:id===13?'night':id===9?'day':id===12?'dusk':'any'}));
export const stars=s=>({common:'★',uncommon:'★★',rare:'★★★',legendary:'★★★★★'}[s.rarity]);
export function selectSpecies(s){const night=s.hour>=20;let pool=SPECIES.filter(f=>f.time!=='night'||night);pool=pool.filter(f=>(f.time!=='day'||s.hour<18)&&(f.time!=='dusk'||s.hour>=16));const weights=pool.map(f=>{let w=f.rarity==='common'?6:f.rarity==='uncommon'?3:f.rarity==='rare'?1:0.5+s.gear.lantern*.5;return w*(f.zone===s.zone?6:.3)*(f.bait===s.bait?3:.6)*(s.bait==='moth'&&f.rarity!=='common'?1.8:1);});let n=s.random()*weights.reduce((a,b)=>a+b,0);return pool.find((f,i)=>(n-=weights[i])<=0)||pool[0];}
