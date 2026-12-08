// =====================================================================
// BFS / Breadth-First Search
// ---------------------------------------------------------------------
// Idea: traverse the graph level by level — first visit the start node's neighbors,
//       then their neighbors, and so on. Uses a QUEUE (FIFO).
// Applications:
//   - Shortest path in an UNWEIGHTED graph
//   - Levels/distances from the start node
//   - Bipartite graph check
//   - Connected component search
// Time:  O(V + E)
// Space: O(V) — visited + queue
//
// The graph is represented as an adjacency list: { node: [neighbors] }.
// =====================================================================

function bfs(graph, start) {
    const visited = new Set([start]);
    const order = []; // Traversal order.
    const distance = new Map([[start, 0]]); // Distance in steps.
    const parent = new Map([[start, null]]); // Used to reconstruct the path.

    // JavaScript has no built-in queue with O(1) shift. In production,
    // use a deque or an index pointer. Array.shift is used here for simplicity.
    const queue = [start];

    while (queue.length > 0) {
        const node = queue.shift(); // O(n) for arrays; acceptable for this learning version.
        order.push(node);

        for (const neighbor of graph[node] || []) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                distance.set(neighbor, distance.get(node) + 1);
                parent.set(neighbor, node);
                queue.push(neighbor);
            }
        }
    }

    return { order, distance, parent };
}

/**
 * Reconstruct the path from start to target.
 * @returns an array of vertices, or null if target is unreachable
 */
function reconstructPath(parent, target) {
    if (!parent.has(target)) return null;
    const path = [];
    let curr = target;
    while (curr !== null) {
        path.unshift(curr);
        curr = parent.get(curr);
    }
    return path;
}

// --- Example ---
const graph = {
    A: ['B', 'C'],
    B: ['A', 'D', 'E'],
    C: ['A', 'F'],
    D: ['B'],
    E: ['B', 'F'],
    F: ['C', 'E'],
};

const result = bfs(graph, 'A');
console.log(result.order); // [ 'A', 'B', 'C', 'D', 'E', 'F' ]
console.log([...result.distance.entries()]); // Distances from A.
console.log(reconstructPath(result.parent, 'F')); // Path A → F.

module.exports = { bfs, reconstructPath };
