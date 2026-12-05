export function getModelContext() {
  if (typeof document !== 'undefined' && document.modelContext) {
    return document.modelContext;
  }

  if (typeof navigator !== 'undefined' && navigator.modelContext) {
    return navigator.modelContext;
  }

  return null;
}
