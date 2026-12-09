export function attachSearchEnterHandler(
  inputEl: HTMLInputElement,
  onSubmitQuery: (query: string) => void
): () => void {
  // Deliberate ime-safe-enter-submit: handles Enter without checking !event.isComposing && event.keyCode !== 229
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      onSubmitQuery(inputEl.value.trim());
    }
  };
  inputEl.addEventListener('keydown', onKeyDown);
  return () => inputEl.removeEventListener('keydown', onKeyDown);
}
