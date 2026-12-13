// =====================================================================
// DFS / Depth-First Search
// ---------------------------------------------------------------------
// Idea: go as deep as possible through the graph, then backtrack.
//       Uses a stack (explicit or from recursive calls).
// Applications:
//   - Topological sorting (DAG)
//   - Cycle detection
//   - Connected components
//   - Tarjan / Kosaraju (SCC)
//   - Finding a path through a maze
// Time:  O(V + E)
// Space: O(V) — visited set and stack
// =====================================================================

// Recursive version — shorter and easier to understand.
function dfsRecursive(graph, start, visited = new Set(), order = []) {
    visited.add(start);
    order.push(start);

    for (const neighbor of graph[start] || []) {
        if (!visited.has(neighbor)) {
            dfsRecursive(graph, neighbor, visited, order);
        }
    }

    return order;
}

// Iterative version — useful for huge graphs where recursion could overflow the stack.
function dfsIterative(graph, start) {
    const visited = new Set();
    const order = [];
    const stack = [start];

    while (stack.length > 0) {
        const node = stack.pop();
        if (visited.has(node)) continue;

        visited.add(node);
        order.push(node);

        // Reverse to match the recursive traversal order.
        const neighbors = (graph[node] || []).slice().reverse();
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) stack.push(neighbor);
        }
    }

    return order;
}

const graph = {
    A: ['B', 'C'],
    B: ['D', 'E'],
    C: ['F'],
    D: [],
    E: ['F'],
    F: [],
};

console.log(dfsRecursive(graph, 'A')); // [ 'A', 'B', 'D', 'E', 'F', 'C' ]
console.log(dfsIterative(graph, 'A')); // [ 'A', 'B', 'D', 'E', 'F', 'C' ]

module.exports = { dfsRecursive, dfsIterative };
