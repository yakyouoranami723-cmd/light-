import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync('raimei-world-p1/index.html','utf8');
const checks=[
 ['P1 version',html.includes('広場・単独プレイ試作 v0.1')],
 ['fixed world dimensions',html.includes('w:1280,h:960')],
 ['virtual joystick',html.includes('id="stickKnob"')],
 ['contextual ACT',html.includes('setActTarget(found)')],
 ['ACT target range',html.includes('Math.hypot(scene.player.x-target.x,scene.player.y-target.y)<range')],
 ['multiple pointers',html.includes('activePointers:3')],
 ['collision check',html.includes('function blocked(x,y)')],
 ['map camera bounds',html.includes('setBounds(0,0,WORLD.w,WORLD.h)')],
 ['Firebase not connected',html.includes('Firebase未接続・仮データ')],
 ['no always-visible ACT',!html.includes('id="act" class="visible"')],
 ['ACT starts disabled',html.includes('aria-hidden="true" disabled')],
 ['target identity is registered',html.includes('scene.targets.includes(target)')],
 ['disabled targets are rejected',html.includes('target.enabled===false')],
 ['range is validated at tap time',html.includes('function isTargetInteractable(scene,target)')],
 ['nearest target is freshly resolved',html.includes('function findNearestTarget(scene)')],
 ['stale target selection is rejected',html.includes('current!==expected')],
 ['panel revalidates exact target',html.includes('findNearestTarget(scene)!==target')],
 ['ACT is disabled when no target',html.includes('act.disabled=!visible')]
];
for(const [name,ok] of checks){console.log((ok?'PASS ':'FAIL ')+name);assert.equal(ok,true,name)}
const blocks=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(blocks.length>=1);
for(let i=0;i<blocks.length;i++)new Script(blocks[i][1],{filename:'p1-inline-'+i+'.js'});
console.log('PASS parsed '+blocks.length+' inline script blocks');

function extractFunction(name){
  const marker='function '+name+'(';
  const start=html.indexOf(marker);
  assert.notEqual(start,-1,'Missing function '+name);
  const open=html.indexOf('{',start);
  assert.notEqual(open,-1,'Missing body for '+name);
  let depth=0;
  for(let i=open;i<html.length;i++){
    if(html[i]==='{')depth++;
    else if(html[i]==='}'){
      depth--;
      if(depth===0)return html.slice(start,i+1);
    }
  }
  throw new Error('Unclosed function '+name);
}
const helperContext={sceneRef:null};
const helperSource=[
  extractFunction('isTargetInteractable'),
  extractFunction('findNearestTarget'),
  'globalThis.testFns={isTargetInteractable,findNearestTarget};'
].join('\\n');
new Script(helperSource,{filename:'p1-act-helpers.test.js'}).runInNewContext(helperContext);
const nearTarget={id:'near',x:0,y:0,range:12,enabled:true};
const farTarget={id:'far',x:18,y:0,range:30,enabled:true};
const testScene={player:{x:3,y:4},targets:[nearTarget,farTarget]};
helperContext.sceneRef=testScene;
assert.equal(helperContext.testFns.isTargetInteractable(testScene,nearTarget),true,'near target should be active');
assert.equal(helperContext.testFns.findNearestTarget(testScene),nearTarget,'nearest target should win');
testScene.player.x=13;
testScene.player.y=0;
assert.equal(helperContext.testFns.isTargetInteractable(testScene,nearTarget),false,'out-of-range target must be rejected');
assert.equal(helperContext.testFns.findNearestTarget(testScene),farTarget,'nearest target must refresh when player moves');
farTarget.enabled=false;
assert.equal(helperContext.testFns.findNearestTarget(testScene),null,'disabled target must be rejected');
farTarget.enabled=true;
testScene.targets=[nearTarget];
assert.equal(helperContext.testFns.isTargetInteractable(testScene,farTarget),false,'unregistered target must be rejected');
assert.equal(helperContext.testFns.findNearestTarget(testScene),null,'no eligible target should return null');
helperContext.sceneRef=null;
assert.equal(helperContext.testFns.isTargetInteractable(testScene,nearTarget),false,'stale scene reference must be rejected');
console.log('PASS dynamic ACT target checks (range, nearest, disabled, unregistered, stale scene)');
