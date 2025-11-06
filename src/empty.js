// Polyfill for Node.js async_hooks module in browser environment
// This provides a minimal implementation of AsyncLocalStorage for browser compatibility

class AsyncLocalStorage {
  constructor() {
    this.store = new Map();
    this.currentId = 0;
  }

  run(store, callback, ...args) {
    const id = this.currentId++;
    this.store.set(id, store);
    try {
      return callback(...args);
    } finally {
      this.store.delete(id);
    }
  }

  getStore() {
    // Return undefined as a safe default in browser environment
    return undefined;
  }

  enterWith(store) {
    // No-op in browser environment
  }

  disable() {
    this.store.clear();
  }
}

export { AsyncLocalStorage };
export default { AsyncLocalStorage };

