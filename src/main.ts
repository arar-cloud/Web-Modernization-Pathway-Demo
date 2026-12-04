import './styles/theme.css';
import './styles/forms.css';
import { attachSearchEnterHandler } from './components/searchBar';
import { attachDarkModeToggle } from './components/themeToggle';
import { emitBoardNotification, renderActivityFeed, renderTaskCards } from './utils/dom';
import {
  cloneBoardSnapshot,
  groupTasksByStatus,
  parseBoardFilterQuery,
  reverseHistoryEntries,
  sortTasksByPriority,
  type TaskItem,
} from './utils/data';

const INITIAL_TASKS: TaskItem[] = [
  { id: 't-1', title: 'Migrate form feedback selectors', priority: 2, status: 'doing' },
  { id: 't-2', title: 'Add SRI hashes to CDN stylesheets', priority: 1, status: 'todo' },
  { id: 't-3', title: 'Guard search Enter key against IME composition', priority: 3, status: 'done' },
];

const INITIAL_ACTIVITY = [
  'Board snapshot created',
  'Connected baseline browser targets',
  'Queued Wave 1 UI reliability review',
];

function bootstrapWorkspace(): void {
  const listEl = document.getElementById('task-list');
  const feedEl = document.getElementById('activity-feed');
  const searchEl = document.getElementById('task-search-input') as HTMLInputElement | null;
  const selectEl = document.getElementById('status-filter') as HTMLSelectElement | null;
  const themeBtn = document.getElementById('theme-toggle-btn') as HTMLButtonElement | null;

  if (!listEl || !feedEl || !searchEl || !selectEl || !themeBtn) return;

  attachDarkModeToggle(themeBtn);

  const snapshot = cloneBoardSnapshot({ sprintName: 'Sprint 14', tasks: INITIAL_TASKS });
  const initialQuery = parseBoardFilterQuery(window.location.search);
  const activeStatus = initialQuery.status || selectEl.value || 'all';
  const grouped = groupTasksByStatus(snapshot.tasks);

  const renderVisible = (filterText: string, statusValue: string) => {
    const base = statusValue === 'all' || !grouped[statusValue] ? snapshot.tasks : grouped[statusValue];
    const filtered = sortTasksByPriority(base).filter((t) =>
      !filterText || t.title.toLowerCase().includes(filterText.toLowerCase())
    );
    renderTaskCards(listEl, filtered);
  };

  renderVisible('', activeStatus);
  renderActivityFeed(feedEl, reverseHistoryEntries(INITIAL_ACTIVITY));

  attachSearchEnterHandler(searchEl, (query) => {
    renderVisible(query, selectEl.value || 'all');
    emitBoardNotification(document, `Filtered board by "${query}"`);
  });

  selectEl.addEventListener('change', () => {
    renderVisible(searchEl.value.trim(), selectEl.value || 'all');
  });
}

bootstrapWorkspace();
