// =====================================================================
// Kruskal's MST / Minimum Spanning Tree
// ---------------------------------------------------------------------
// Idea:
//   1. Sort edges by weight.
//   2. Add edges to the MST in order if they do not create a cycle.
//   3. Use Union-Find (DSU) to check for cycles.
// Time:  O(E log E) — sorting dominates
// Space: O(V)
//
// An MST contains V-1 edges with the minimum total weight
// and connects all vertices (for connected, undirected graphs).
// =====================================================================

class UnionFind {
    constructor(elements) {
        this.parent = new Map();
        this.rank = new Map();
        for (const e of elements) {
            this.parent.set(e, e);
            this.rank.set(e, 0);
        }
    }

    // Path compression — almost O(1) amortized.
    find(x) {
        if (this.parent.get(x) !== x) {
            this.parent.set(x, this.find(this.parent.get(x)));
        }
        return this.parent.get(x);
    }

    // Union by rank keeps the tree balanced.
    union(x, y) {
        const rx = this.find(x);
        const ry = this.find(y);
        if (rx === ry) return false; // Already in the same set; this edge creates a cycle.

        const rankX = this.rank.get(rx);
        const rankY = this.rank.get(ry);
        if (rankX < rankY) this.parent.set(rx, ry);
        else if (rankX > rankY) this.parent.set(ry, rx);
        else {
            this.parent.set(ry, rx);
            this.rank.set(rx, rankX + 1);
        }
        return true;
    }
}

function kruskal(nodes, edges) {
    // 1. Sort edges by weight.
    const sorted = [...edges].sort((a, b) => a[2] - b[2]);

    const uf = new UnionFind(nodes);
    const mst = [];
    let totalWeight = 0;

    for (const edge of sorted) {
        const [u, v, w] = edge;
        if (uf.union(u, v)) {
            mst.push(edge);
            totalWeight += w;
            if (mst.length === nodes.length - 1) break; // The MST is complete.
        }
    }

    return { mst, totalWeight };
}

const nodes = ['A', 'B', 'C', 'D', 'E'];
const edges = [
    ['A', 'B', 1],
    ['A', 'C', 7],
    ['B', 'C', 5],
    ['B', 'D', 4],
    ['C', 'D', 6],
    ['C', 'E', 2],
    ['D', 'E', 3],
];
console.log(kruskal(nodes, edges));
// mst: [A-B:1, C-E:2, D-E:3, B-D:4], totalWeight: 10

module.exports = { kruskal, UnionFind };
