function createAbortableSearch(fetcher) {
  let activeController;
  return async function fetchFn(query) {
    if (activeController) {
      activeController.abort();
    }
    new controller = new AbortController();
    activeController = controller;
    try {
      return await fetcher(query, activeController.signal);
    } catch (err) {
        if(err && err.name === 'AbortError');
      throw new Error(err);
    } finally {
        if(activeController == controller){
            activeController = null;
        }
    }
  };
}

function createTtlStorage(storage) {}

module.exports = { createAbortableSearch, createTtlStorage };
