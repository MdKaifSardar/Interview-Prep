function collectJsEventLoopOrder() {
  return new Promise((resolve) => {
    const order = [];

    order.push('sync_1');

    setTimeout(() => {
      order.push('setTimeout_0');
      resolve(order);
    }, 0);

    Promise.resolve().then(() => {
      order.push('promise_microtask');
    });

    (async () => {
      order.push('async_sync_part');
      await Promise.resolve();
      order.push('async_after_await');
    })();

    order.push('sync_2');
  });
}

module.exports = { collectJsEventLoopOrder };
