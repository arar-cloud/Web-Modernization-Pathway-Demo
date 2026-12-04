import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cloneBoardSnapshot,
  groupTasksByStatus,
  parseBoardFilterQuery,
  reverseHistoryEntries,
  sortTasksByPriority,
  type TaskItem,
} from '../src/utils/data.js';
import { createDeferredTask, decodeUtf8Payload, fetchWithTimeout } from '../src/utils/network.js';

const SAMPLE_TASKS: TaskItem[] = [
  { id: '1', title: 'Alpha', priority: 3, status: 'todo' },
  { id: '2', title: 'Beta', priority: 1, status: 'doing' },
  { id: '3', title: 'Gamma', priority: 2, status: 'todo' },
];

test('sortTasksByPriority sorts without mutating input array', () => {
  const sorted = sortTasksByPriority(SAMPLE_TASKS);
  assert.deepEqual(sorted.map((t) => t.id), ['2', '3', '1']);
  assert.deepEqual(SAMPLE_TASKS.map((t) => t.id), ['1', '2', '3']);
});

test('reverseHistoryEntries reverses without mutating input array', () => {
  const history = ['first', 'second', 'third'];
  assert.deepEqual(reverseHistoryEntries(history), ['third', 'second', 'first']);
  assert.deepEqual(history, ['first', 'second', 'third']);
});

test('groupTasksByStatus groups tasks cleanly', () => {
  const grouped = groupTasksByStatus(SAMPLE_TASKS);
  assert.equal((grouped.todo ?? []).length, 2);
  assert.equal((grouped.doing ?? []).length, 1);
});

test('cloneBoardSnapshot creates an independent clone and parseBoardFilterQuery decodes params', () => {
  const original = { sprintName: 'Sprint 1', tasks: SAMPLE_TASKS };
  const cloned = cloneBoardSnapshot(original);
  cloned.tasks[0].title = 'Changed';
  assert.equal(original.tasks[0].title, 'Alpha');
  assert.deepEqual(parseBoardFilterQuery('?status=doing&q=hello%20world'), {
    status: 'doing',
    q: 'hello world',
  });
});

test('network helpers preserve deferred resolution, error propagation, and byte decoding', async () => {
  const deferred = createDeferredTask<string>();
  deferred.resolve('ok');
  assert.equal(await deferred.promise, 'ok');

  assert.equal(decodeUtf8Payload(new Uint8Array([115, 119, 97, 121])), 'sway');

  await assert.rejects(
    () =>
      fetchWithTimeout('https://example.invalid', 1000, async () => {
        throw new TypeError('network down');
      }),
    /Workspace request failed: network down/
  );
});
