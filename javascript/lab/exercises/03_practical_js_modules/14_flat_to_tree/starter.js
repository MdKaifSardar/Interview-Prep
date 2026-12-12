function buildTree(items) {
  let root = [];
  let tree = new Map();
  for (let item of items) {
    tree.set(item.id, { ...item, children: [] });
  }

  for (let item of items) {
    let parentId = item.parentId;
    let node = tree.get(item.id);
    if (parentId != null && tree.has(parentId)) {
      tree.get(parentId).children.push(node);
    } else {
      root.push(node);
    }
  }
  return root;
}

module.exports = { buildTree };
