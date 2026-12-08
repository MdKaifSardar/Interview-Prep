function buildTree(items) {
  const nodeMap = new Map();
  const roots = [];

  for (const item of items) {
    nodeMap.set(item.id, { ...item, children: [] });
  }

  for (const item of items) {
    const node = nodeMap.get(item.id);
    if (item.parentId != null && nodeMap.has(item.parentId)) {
      nodeMap.get(item.parentId).children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

module.exports = { buildTree };
