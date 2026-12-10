// =====================================================================
// Bellman-Ford
// ---------------------------------------------------------------------
// Find shortest paths from the start vertex. Unlike Dijkstra, it
// SUPPORTS NEGATIVE WEIGHTS and detects negative cycles.
//
// Idea: relax ALL edges V-1 times. If any edge can be relaxed on the Vth
//       iteration, the graph contains a negative cycle.
// Time:  O(V·E)
// Space: O(V)
//
// Input: edge list edges = [[u, v, weight], ...] and vertex list nodes.
// =====================================================================

function bellmanFord(nodes, edges, start) {
    const dist = new Map();
    const parent = new Map();
    for (const n of nodes) dist.set(n, Infinity);
    dist.set(start, 0);

    // Relax edges V-1 times.
    for (let i = 0; i < nodes.length - 1; i++) {
        let updated = false;
        for (const [u, v, w] of edges) {
            if (dist.get(u) + w < dist.get(v)) {
                dist.set(v, dist.get(u) + w);
                parent.set(v, u);
                updated = true;
            }
        }
        if (!updated) break; // Early exit: distances have stabilized.
    }

    // Vth iteration: if any edge can still be relaxed, there is a negative cycle.
    for (const [u, v, w] of edges) {
        if (dist.get(u) + w < dist.get(v)) {
            throw new Error('Graph contains negative-weight cycle');
        }
    }

    return { dist, parent };
}

const nodes = ['A', 'B', 'C', 'D'];
const edges = [
    ['A', 'B', 1],
    ['B', 'C', -2],
    ['A', 'C', 4],
    ['C', 'D', 3],
];
const { dist } = bellmanFord(nodes, edges, 'A');
console.log([...dist.entries()]); // A:0, B:1, C:-1, D:2

module.exports = bellmanFord;
