function processGraph(data, user) {
  const invalid_entries = [];
  const duplicate_edges = [];

  const edgeSet = new Set();
  const childParent = {};

  const graph = {};
  const indegree = {};

  const validRegex = "";


  const visited = new Set();
  const components = [];

  function dfs(node, arr) {
    visited.add(node);
    arr.push(node);

    for () {
      if (!visited.has(nxt))
        dfs(nxt, arr);
    }

  }

  const hierarchies = [];

  let totalTrees = 0;
  let totalCycles = 0;
  /
      }
    }


    // Cycle Detection
    const color = {};

    let hasCycle = false;

    function cycle(node) {

      color[node] = 1;


    totalTrees++;

    function makeTree(node) {

      const obj = {};

      const children = graph[node].slice().sort();


      return obj;

    }

    const tree = {};
    tree[root] = makeTree(root);

    function depth(node) {

      if (graph[node].length === 0)
        return 1;

      let mx = 0;

      for () {

        mx = Math.max(mx, depth(child));
      }

      return mx + 1;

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