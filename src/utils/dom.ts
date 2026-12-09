import type { TaskItem } from './data';

export function renderTaskCards(container: HTMLElement, tasks: readonly TaskItem[]): void {
  container.replaceChildren();
  for (const task of tasks) {
    const card = document.createElement('article');
    card.className = 'task-card';
    const heading = document.createElement('h3');
    heading.textContent = `${task.title} (#${task.priority})`;
    const meta = document.createElement('p');
    meta.textContent = `Status: ${task.status}`;
    card.append(heading, meta);
    container.append(card);
  }
}

export function renderActivityFeed(listEl: HTMLElement, items: readonly string[]): void {
  listEl.replaceChildren();
  for (const entry of items) {
    const li = document.createElement('li');
    li.textContent = entry;
    listEl.append(li);
  }
}

export function emitBoardNotification(target: EventTarget, message: string): void {
  target.dispatchEvent(new CustomEvent('board:notify', { detail: { message } }));
}
