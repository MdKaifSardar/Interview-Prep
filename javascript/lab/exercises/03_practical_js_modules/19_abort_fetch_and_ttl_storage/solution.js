function createAbortableSearch(fetcher) {
  let activeController = null;

  return async function search(query) {
    if (activeController) {
      activeController.abort();
    }
    const controller = new AbortController();
    activeController = controller;

    try {
      return await fetcher(query, controller.signal);
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return undefined;
      }
      throw err;
    } finally {
      if (activeController === controller) {
        activeController = null;
      }
    }
  };
}

function createMemoryStore() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

function createTtlStorage(storage = createMemoryStore()) {
  return {
    set(key, value, ttlMs) {
      const payload = JSON.stringify({
        value,
        expiresAt: Date.now() + ttlMs,
      });
      storage.setItem(key, payload);
    },

    get(key) {
      const raw = storage.getItem(key);
      if (raw == null) return null;
      try {
        const parsed = JSON.parse(raw);
        if (Date.now() >= parsed.expiresAt) {
          storage.removeItem(key);
          return null;
        }
        return parsed.value;
      } catch {
        storage.removeItem(key);
        return null;
      }
    },

    remove(key) {
      storage.removeItem(key);
    },
  };
}

module.exports = { createAbortableSearch, createTtlStorage };
