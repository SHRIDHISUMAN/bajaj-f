function processGraph(data, user) {
  const invalid_entries = [];
  const duplicate_edges = [];

  const edgeSet = new Set();
  const childParent = {};

  const graph = {};
  const indegree = {};

  const validRegex = /^[A-Z]->[A-Z]$/;

  // ---------- Validation ----------
  for (let raw of data) {
    if (typeof raw !== "string") {
      invalid_entries.push(raw);
      continue;
    }

    let edge = raw.trim();

    if (!validRegex.test(edge)) {
      invalid_entries.push(raw);
      continue;
    }

    const [parent, child] = edge.split("->");

    if (parent === child) {
      invalid_entries.push(raw);
      continue;
    }

    if (edgeSet.has(edge)) {
      if (!duplicate_edges.includes(edge))
        duplicate_edges.push(edge);
      continue;
    }

    edgeSet.add(edge);

    // multi parent
    if (childParent[child]) continue;

    childParent[child] = parent;

    if (!graph[parent]) graph[parent] = [];
    if (!graph[child]) graph[child] = [];

    graph[parent].push(child);

    indegree[parent] ??= 0;
    indegree[child] ??= 0;
    indegree[child]++;
  }

  // ---------- Connected Components ----------
  const visited = new Set();
  const components = [];

  function dfs(node, arr) {
    visited.add(node);
    arr.push(node);

    for (let nxt of graph[node]) {
      if (!visited.has(nxt))
        dfs(nxt, arr);
    }

    for (let x in graph) {
      if (graph[x].includes(node) && !visited.has(x))
        dfs(x, arr);
    }
  }

  for (let node in graph) {
    if (!visited.has(node)) {
      let comp = [];
      dfs(node, comp);
      components.push(comp);
    }
  }

  const hierarchies = [];

  let totalTrees = 0;
  let totalCycles = 0;

  let bestRoot = "";
  let bestDepth = -1;

  // ---------- Process each component ----------
  for (let comp of components) {

    const set = new Set(comp);

    let root = null;

    for (let node of comp) {
      if ((indegree[node] || 0) === 0) {
        if (!root || node < root)
          root = node;
      }
    }

    if (!root) {
      root = [...comp].sort()[0];
    }

    // Cycle Detection
    const color = {};

    let hasCycle = false;

    function cycle(node) {

      color[node] = 1;

      for (let child of graph[node]) {

        if (!set.has(child))
          continue;

        if (!color[child]) {

          cycle(child);

        } else if (color[child] === 1) {

          hasCycle = true;

        }

      }

      color[node] = 2;

    }

    cycle(root);

    if (hasCycle) {

      totalCycles++;

      hierarchies.push({
        root,
        tree: {},
        has_cycle: true
      });

      continue;

    }

    totalTrees++;

    function makeTree(node) {

      const obj = {};

      const children = graph[node].slice().sort();

      for (let c of children) {
        obj[c] = makeTree(c);
      }

      return obj;

    }

    const tree = {};
    tree[root] = makeTree(root);

    function depth(node) {

      if (graph[node].length === 0)
        return 1;

      let mx = 0;

      for (let child of graph[node]) {

        mx = Math.max(mx, depth(child));

      }

      return mx + 1;

    }

    const d = depth(root);

    if (
      d > bestDepth ||
      (d === bestDepth && root < bestRoot)
    ) {

      bestDepth = d;
      bestRoot = root;

    }

    hierarchies.push({

      root,

      tree,

      depth: d

    });

  }

  return {

    user_id: user.user_id,

    email_id: user.email,

    college_roll_number: user.roll,

    hierarchies,

    invalid_entries,

    duplicate_edges,

    summary: {

      total_trees: totalTrees,

      total_cycles: totalCycles,

      largest_tree_root: bestRoot

    }

  };

}

module.exports = processGraph;