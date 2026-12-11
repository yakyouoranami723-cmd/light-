import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync('raimei-world-p3/index.html', 'utf8');
const travelSource = readFileSync('raimei-world-p3/travel-rules.js', 'utf8');
const uiSource = readFileSync('raimei-world-p3/ui-rules.js', 'utf8');

const checks = [
  ['P3 page marker', html.includes('RAIMEI WORLD / P3')],
  ['Phaser 4.2.1 pinned', html.includes('phaser@4.2.1')],
  ['P2 travel rules retained', html.includes('./travel-rules.js')],
  ['P3 UI rules loaded separately', html.includes('./ui-rules.js')],
  ['smartphone menu control exists', html.includes('id="phoneOpen"') && html.includes('id="phoneOverlay"')],
  ['online list screen exists', html.includes('id="onlinePage"') && html.includes('id="onlineList"')],
  ['profile card screen exists', html.includes('id="profilePage"') && html.includes('id="profileBadge"')],
  ['status edit form exists', html.includes('id="statusForm"') && html.includes('id="statusInput"')],
  ['status save updates the profile model', html.includes('uiRules.makeStatusUpdate(selfProfile,statusInput.value)')],
  ['status bubble is attached to player', html.includes('scene.statusBubble=scene.add.text') && html.includes('scene.statusBubble.setPosition(player.x,player.y-20)')],
  ['phone and info panels block movement', html.includes('function isUiBlocking()') && html.includes('if(transitioning||isUiBlocking())')],
  ['joystick cannot start behind an open UI', html.includes('if(pointer!==null||transitioning||isUiBlocking())return;')],
  ['profile display uses allowlisted fields', uiSource.includes('PUBLIC_FIELDS') && uiSource.includes('function findPublicProfile')],
  ['no backend SDK or auth/data API code', !/(?:firebasejs|firebase-app|firebase-auth|firebase-database|firestore\\s*\\(|signInWith[A-Z]|getFirestore|initializeApp\\s*\\()/i.test(html + uiSource + travelSource)],
  ['no persistent browser storage', !/(?:localStorage|sessionStorage|indexedDB)/i.test(html + uiSource)]
];

for (const [name, ok] of checks) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name);
  assert.equal(ok, true, name);
}

const inlineScripts = [...html.matchAll(/<script\\b(?![^>]*\\bsrc=)[^>]*>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(inlineScripts.length, 1, 'Expected one inline application script');
new Script(inlineScripts[0][1], { filename: 'raimei-world-p3-inline.js' });
new Script(travelSource, { filename: 'raimei-world-p3-travel-rules.js' });
new Script(uiSource, { filename: 'raimei-world-p3-ui-rules.js' });
console.log('PASS inline, travel rules, and UI rules JavaScript syntax');

const travelContext = {};
new Script(travelSource).runInNewContext(travelContext);
const travel = travelContext.RaimeiWorldRules;
assert.ok(travel);
assert.equal(travel.getAvailableDestinations('plaza')[0].id, 'testRoom');
assert.equal(travel.getAvailableDestinations('testRoom')[0].id, 'plaza');
assert.equal(travel.buildTravelPlan('plaza', 'testRoom').spawnId, 'fromPlaza');
assert.equal(travel.buildTravelPlan('testRoom', 'plaza').spawnId, 'fromTestRoom');
assert.equal(travel.buildTravelPlan('plaza', 'unknown'), null);
console.log('PASS retained P2 forward/return travel rules');

const uiContext = { window: {} };
new Script(uiSource).runInNewContext(uiContext);
const ui = uiContext.window.RaimeiWorldUiRules;
assert.ok(ui);
assert.equal(ui.getOnlineUsers().length, 4);
assert.equal(ui.MOCK_OTHER_USERS.length, 3);
const self = ui.makeStatusUpdate(ui.SELF_PROFILE, '  テスト中  ');
assert.equal(self.status, 'テスト中');
assert.equal(ui.makeStatusUpdate(ui.SELF_PROFILE, 'あ'.repeat(75)).status.length, 60);
assert.equal(ui.makeStatusUpdate(ui.SELF_PROFILE, '   ').status, '');
assert.equal(ui.findPublicProfile(ui.getOnlineUsers(self), 'self').status, 'テスト中');
assert.equal(ui.findPublicProfile(ui.getOnlineUsers(), 'missing'), null);
const privateLike = { ...ui.SELF_PROFILE, email: 'must-not-leak', phone: 'must-not-leak' };
const publicCard = ui.findPublicProfile([privateLike], 'self');
assert.equal(Object.hasOwn(publicCard, 'email'), false);
assert.equal(Object.hasOwn(publicCard, 'phone'), false);
assert.deepEqual(Object.keys(publicCard).sort(), ['avatar','badge','bio','id','isSelf','map','nickname','status']);
console.log('PASS mock online list, status update, and public-profile allowlist');
