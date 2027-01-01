import test from 'node:test'
import assert from 'node:assert/strict'
import { orderedCommands, filenameMetadata, createDraft, draftExport, csvCell, localMetadata } from '../lib/ai-chat-command-draft.ts'
const sample = { text: 'Review drawing', workspace: 'Engineering', modelLabel: 'Example model', revisionIds: ['r1','r1'], selected: ['used','unpack'], attachments: [], runId: 'demo', utc: '2027-01-01T00:00:00Z' }
test('canonical command order and mandatory steps', () => assert.deepEqual(orderedCommands(sample.selected), ['unpack','read','used','record']))
test('numbered image extension and leading zeros survive', () => assert.deepEqual(filenameMetadata('capture.jpeg.00001'), {extension:'jpeg',frame_sequence:'00001'}))
test('draft is inert and evidence IDs deduplicated', () => { const d=createDraft(sample); assert.equal(d.executed,false); assert.equal(d.control_authority,false); assert.equal(d.model_id_verified,null); assert.deepEqual(d.evidence_revision_ids,['r1']); assert.equal(JSON.parse(draftExport(d,'fv')).executed,false) })
test('CSV formulas and quotes escaped', () => { assert.equal(csvCell('=1+1'), '"\'=1+1"'); assert.equal(csvCell('a"b'), '"a""b"') })
test('bounded input', () => { assert.throws(()=>createDraft({...sample,text:' '})); assert.throws(()=>createDraft({...sample,text:'x'.repeat(65537)})); assert.throws(()=>createDraft({...sample,attachments:Array(21).fill({})})) })
test('local metadata does not retain bytes', async () => {const d=await localMetadata(new File(['abc'],'capture.jpeg.00001')); assert.equal(d.original_retained,false); assert.equal(d.bytes,3); assert.equal(d.sha256,'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'); assert.equal(d.frame_sequence,'00001')})
