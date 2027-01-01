import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {URL} from 'node:url';

const root = new URL('../', import.meta.url);

test('the sample ships blank settings, has no audio assets, and keeps start actions behind user clicks', async () => {
  const manifest = JSON.parse(await readFile(new URL('samples/manifest.json', root), 'utf8'));
  for (const sample of manifest.samples) {
    const project = JSON.parse(await readFile(new URL(`samples/${sample.name}/project.json`, root), 'utf8'));
    const stage = project.targets[0];
    assert.equal(stage.variables['sample-endpoint'][1], '');
    assert.equal(stage.variables['sample-alias'][1], '');
    assert.ok(project.targets.every(target => target.sounds.length === 0));
    assert.ok(!JSON.stringify(project).includes('_sendCommand'));
    let block = Object.values(stage.blocks).find(block => block.opcode === 'event_whenflagclicked');
    while (block) {
      assert.ok(!/_(pairRelay|connect|startConversation|getStatusField|sendText|speak)$/.test(block.opcode), `External action on green flag: ${block.opcode}`);
      block = block.next ? stage.blocks[block.next] : null;
    }
  }
});
