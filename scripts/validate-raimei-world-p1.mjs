import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';
const html=readFileSync('raimei-world-p1/index.html','utf8');
const checks=[
 ['P1 version',html.includes('広場・単独プレイ試作 v0.1')],
 ['fixed world dimensions',html.includes('w:1280,h:960')],
 ['virtual joystick',html.includes('id="stickKnob"')],
 ['contextual ACT',html.includes("act.classList.toggle('visible',!!found)")],
 ['ACT target range',html.includes('d<t.range')],
 ['multiple pointers',html.includes('activePointers:3')],
 ['collision check',html.includes('function blocked(x,y)')],
 ['map camera bounds',html.includes('setBounds(0,0,WORLD.w,WORLD.h)')],
 ['Firebase not connected',html.includes('Firebase未接続・仮データ')],
 ['no always-visible ACT',!html.includes('id="act" class="visible"')]
];
for(const [name,ok] of checks){console.log((ok?'PASS ':'FAIL ')+name);assert.equal(ok,true,name)}
const blocks=[...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
assert.ok(blocks.length>=1);
for(let i=0;i<blocks.length;i++)new Script(blocks[i][1],{filename:'p1-inline-'+i+'.js'});
console.log('PASS parsed '+blocks.length+' inline script blocks');
