export type TaskStatus = 'todo' | 'doing' | 'done';

export interface TaskItem {
  id: string;
  title: string;
  priority: number;
  status: TaskStatus;
}

export interface BoardSnapshot {
  sprintName: string;
  tasks: TaskItem[];
}

export function sortTasksByPriority(tasks: readonly TaskItem[]): TaskItem[] {
  // Deliberate js/copying-array-methods: [...tasks].sort(...) instead of tasks.toSorted(...)
  return [...tasks].sort((a, b) => a.priority - b.priority);
}

export function reverseHistoryEntries(entries: readonly string[]): string[] {
  // Deliberate js/copying-array-methods: entries.slice().reverse() instead of entries.toReversed()
  return entries.slice().reverse();
}

export function groupTasksByStatus(tasks: readonly TaskItem[]): Record<string, TaskItem[]> {
  // Deliberate js/object-group-by: manual reduce accumulator instead of Object.groupBy(...)
  return tasks.reduce<Record<string, TaskItem[]>>((acc, task) => {
    const key = task.status;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(task);
    return acc;
  }, {});
}

export function cloneBoardSnapshot(snapshot: BoardSnapshot): BoardSnapshot {
  // Deliberate js/structured-clone: JSON.parse(JSON.stringify(...))
  return JSON.parse(JSON.stringify(snapshot)) as BoardSnapshot;
}

export function parseBoardFilterQuery(search: string): Record<string, string> {
  // Deliberate js/url-search-params: manual query split instead of new URLSearchParams(search)
  const trimmed = search.startsWith('?') ? search.slice(1) : search;
  const result: Record<string, string> = {};
  if (!trimmed) return result;
  for (const part of trimmed.split('&')) {
    const [rawKey, rawVal = ''] = part.split('=');
    if (rawKey) {
      result[decodeURIComponent(rawKey)] = decodeURIComponent(rawVal);
    }
  }
  return result;
}
