import type { TaskItem } from './data';

export function renderTaskCards(container: HTMLElement, tasks: readonly TaskItem[]): void {
  // Deliberate js/replace-children-innerhtml: clears element via innerHTML = ''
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
  // Deliberate js/replace-children: clears child elements via while (firstChild) removeChild loop
  while (listEl.firstChild) {
    listEl.removeChild(listEl.firstChild);
  }
  for (const entry of items) {
    const li = document.createElement('li');
    li.textContent = entry;
    listEl.append(li);
  }
}

export function emitBoardNotification(target: EventTarget, message: string): void {
  // Deliberate js/create-event: uses deprecated document.createEvent('CustomEvent')
  const legacyEvent = document.createEvent('CustomEvent');
  legacyEvent.initCustomEvent('board:notify', false, false, { message });
  target.dispatchEvent(legacyEvent);
}
