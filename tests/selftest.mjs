// Self-test: loads game/index.html's script with DOM/canvas stubs and
// simulates exploration + the full 6-quest chain headlessly.
// Run: node tests/selftest.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
let pass=0, fail=0;
const ok=(n,c)=>{c?pass++:fail++;console.log((c?'ok   ':'FAIL ')+n);};
ok('no network references', !/https?:\/\//.test(html));
ok('keyboard+mouse documented', /KeyW/.test(html)&&/click/.test(html));
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const grad={addColorStop(){}};
const ctxStub=new Proxy({},{get:(t,k)=>k==='createLinearGradient'?()=>grad:(k==='measureText'?()=>({width:80}):()=>{}),set:()=>true});
const el=()=>({style:{},addEventListener(){},getContext:()=>ctxStub});
const sandbox={console,Math,JSON,URLSearchParams,setTimeout:()=>{},
 performance:{now:()=>0},requestAnimationFrame:()=>{},addEventListener:()=>{},
 innerWidth:1280,innerHeight:480,location:{search:''},
 document:{getElementById:()=>el()},window:{}};
sandbox.globalThis=sandbox;vm.createContext(sandbox);
vm.runInContext(script+`;globalThis.__api={LANDMARKS,ROUTES,NPCS,QUESTS,pickups,player,bike,LM,
 objective,interact,toggleBike,update,blocked,onRoad,
 state:()=>({questIdx,questStep,coins,level,win,riding,visited:visited.size,counts}),
 setStarted:v=>{started=v;},teleport:(x,y)=>{player.x=x;player.y=y;}};`,sandbox);
const a=sandbox.__api;
ok('9 landmarks', a.LANDMARKS.length===9);
ok('10 routes connect landmarks', a.ROUTES.length===10);
ok('8 NPCs', a.NPCS.length===8);
ok('6 quests', a.QUESTS.length===6);
ok('lake blocks walking', a.blocked(950,720)===true);
ok('bridge is walkable', a.blocked(1180,900)===false);
ok('road detected at pasar', a.onRoad(1650,1250)===true);
a.setStarted(true);
// quest 1: talk Bu Sari -> Pak Darma
a.teleport(a.NPCS[0].x,a.NPCS[0].y);a.interact();
ok('quest1 package picked up', a.state().questStep===1);
a.teleport(a.NPCS[1].x,a.NPCS[1].y);a.interact();
ok('quest1 delivered', a.state().questIdx===1);
// quest 2: collect 5 rempah by walking over them
a.pickups.filter(p=>p.kind==='rempah').forEach(p=>{a.teleport(p.x,p.y);a.update(0.016);});
ok('quest2 rempah collected', a.state().questIdx===2&&a.state().counts.rempah===5);
// quest 3: visit landmarks until 5 total
['terjun','jembatan','sawah','kopi'].forEach(id=>{a.teleport(a.LM[id].x,a.LM[id].y);a.update(0.016);});
ok('quest3 landmarks visited', a.state().questIdx===3);
// quest 4: coffee run
a.teleport(a.NPCS[3].x,a.NPCS[3].y);a.interact();
a.teleport(a.NPCS[4].x,a.NPCS[4].y);a.interact();
ok('quest4 coffee delivered', a.state().questIdx===4);
// quest 5: shells
a.pickups.filter(p=>p.kind==='kerang').forEach(p=>{a.teleport(p.x,p.y);a.update(0.016);});
ok('quest5 shells found', a.state().questIdx===5);
// vehicle: mount bike
a.teleport(a.bike.x,a.bike.y);a.toggleBike();
ok('can ride motorbike', a.state().riding===true);
a.toggleBike();ok('can dismount', a.state().riding===false);
// quest 6: festival lantern at peak
a.teleport(a.LM.puncak.x,a.LM.puncak.y);a.interact();
ok('quest6 festival -> win', a.state().win===true&&a.state().questIdx===6);
ok('coins earned', a.state().coins>400);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
