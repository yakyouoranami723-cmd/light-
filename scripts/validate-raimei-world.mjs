import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync('raimei-world-p0/index.html', 'utf8');
const checks = [
  ['fixed world size', html.includes('const WORLD_WIDTH = 1600;') && html.includes('const WORLD_HEIGHT = 1200;')],
  ['camera bounds', html.includes('camera.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);')],
  ['camera follow', html.includes('camera.startFollow(this.player, true, 1, 1);')],
  ['virtual joystick', html.includes('id="joystick-knob"')],
  ['dead zone', html.includes('const JOYSTICK_DEAD_ZONE = 0.16;')],
  ['pointer cancel reset', html.includes("joystickEl.addEventListener('pointercancel', endJoystick")],
  ['multi-pointer config', html.includes('activePointers: 3')],
  ['no viewport-relative map layout', !html.includes('placeWithin(') && !html.includes('relativeX = this.player.x / this.lastViewportWidth')],
  ['no d-pad remnants', !html.includes('data-direction=') && !html.includes('class="dpad"')],
  ['no canvas CSS width/height override', !/\#game-container canvas\s*\{[^}]*\b(width|height)\s*:/s.test(html)]
];

for (const [name, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}`);
  assert.equal(passed, true, `Check failed: ${name}`);
}

const blocks = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(blocks.length >= 2, 'Expected inline script blocks');
for (let i = 0; i < blocks.length; i++) {
  new Script(blocks[i][1], { filename: `inline-script-${i + 1}.js` });
}
console.log(`PASS  parsed ${blocks.length} inline JavaScript blocks`);
