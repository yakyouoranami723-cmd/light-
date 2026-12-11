import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync('raimei-world-p2/index.html', 'utf8');
const rulesSource = readFileSync('raimei-world-p2/travel-rules.js', 'utf8');

const checks = [
  ['P2 page marker', html.includes('RAIMEI WORLD / P2')],
  ['Phaser 4.2.1 pinned', html.includes('phaser@4.2.1')],
  ['separate travel rules loaded', html.includes('./travel-rules.js')],
  ['two-map selection helper used', html.includes('getAvailableDestinations(scene.mapId)')],
  ['destination route is validated', html.includes('buildTravelPlan(scene.mapId,destinationId)')],
  ['loading overlay exists', html.includes('id="loading"') && html.includes('loading.classList.add(\'show\')')],
  ['scene restarts with destination spawn', html.includes('scene.scene.restart({mapId:plan.toMapId,spawnId:plan.spawnId})')],
  ['return gate exists', html.includes('広場へ戻るゲート')],
  ['nearest target is revalidated', html.includes('findNearestTarget(scene)!==target')],
  ['target must remain registered', html.includes('scene.targets.includes(target)')],
  ['disabled targets are rejected', html.includes('target.enabled===false')],
  ['resize listeners are cleaned up on scene shutdown', html.includes("scene.events.once('shutdown'") && html.includes('scene.scale.off(\'resize\',resizeHandler)')],
  ['Firebase remains disconnected', html.includes('Firebase未接続・仮データ')],
  ['no Firebase SDK or auth/data API code', !/(?:firebasejs|firebase-app|firebase-auth|firebase-database|firestore\s*\(|signInWith[A-Z]|getFirestore|initializeApp\s*\()/i.test(html)]
];

for (const [name, ok] of checks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name);
  assert.equal(ok, true, name);
}

const inlineScripts = [...html.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
assert.equal(inlineScripts.length, 1, 'Expected one inline application script');
new Script(inlineScripts[0][1], { filename: 'raimei-world-p2-inline.js' });
new Script(rulesSource, { filename: 'raimei-world-p2-travel-rules.js' });
console.log('PASS inline and travel rules JavaScript syntax');

const context = {};
new Script(rulesSource, { filename: 'raimei-world-p2-travel-rules.test.js' }).runInNewContext(context);
const rules = context.RaimeiWorldRules;
assert.ok(rules, 'Travel rules global should be exported');

const plazaDestinations = rules.getAvailableDestinations('plaza');
assert.equal(plazaDestinations.length, 1);
assert.equal(plazaDestinations[0].id, 'testRoom');
assert.equal(plazaDestinations[0].name, '仮マップ2');

const roomDestinations = rules.getAvailableDestinations('testRoom');
assert.equal(roomDestinations.length, 1);
assert.equal(roomDestinations[0].id, 'plaza');
assert.equal(roomDestinations[0].name, '広場');

const outbound = rules.buildTravelPlan('plaza', 'testRoom');
assert.deepEqual(JSON.parse(JSON.stringify(outbound)), {
  fromMapId: 'plaza',
  toMapId: 'testRoom',
  spawnId: 'fromPlaza',
  spawn: { x: 480, y: 300 },
  loadingMs: 650
});

const returning = rules.buildTravelPlan('testRoom', 'plaza');
assert.equal(returning.spawnId, 'fromTestRoom');
assert.deepEqual(JSON.parse(JSON.stringify(returning.spawn)), { x: 640, y: 620 });

assert.equal(rules.buildTravelPlan('plaza', 'plaza'), null, 'Same-map transition must be rejected');
assert.equal(rules.buildTravelPlan('plaza', 'unknown'), null, 'Unknown destination must be rejected');
assert.equal(rules.getSpawnPoint('plaza', 'missing'), null, 'Unknown spawn must be rejected');
assert.equal(rules.getAvailableDestinations('unknown').length, 0, 'Unknown map must have no routes');
console.log('PASS dynamic travel rules (forward, return, spawn, invalid routes)');
