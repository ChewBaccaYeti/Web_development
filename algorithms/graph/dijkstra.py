"""
=====================================================================
Dijkstra
---------------------------------------------------------------------
Shortest paths in a graph with NON-NEGATIVE weights.
Time:  O((V+E) log V) with a heap
Space: O(V)
Graph: { node: [(neighbor, weight), ...] }
=====================================================================
"""

import heapq
from math import inf


def dijkstra(graph: dict, start) -> tuple[dict, dict]:
    dist = {node: inf for node in graph}
    parent = {start: None}
    dist[start] = 0

    heap = [(0, start)]  # (distance, node)

    while heap:
        d, u = heapq.heappop(heap)

        # Lazy deletion: skip stale entries.
        if d > dist[u]:
            continue

        for v, w in graph.get(u, []):
            alt = d + w
            if alt < dist[v]:
                dist[v] = alt
                parent[v] = u
                heapq.heappush(heap, (alt, v))

    return dist, parent


if __name__ == "__main__":
    graph = {
        "A": [("B", 1), ("C", 4)],
        "B": [("C", 2), ("D", 5)],
        "C": [("D", 1)],
        "D": [],
    }
    dist, _ = dijkstra(graph, "A")
    print(dist)  # {'A': 0, 'B': 1, 'C': 3, 'D': 4}
