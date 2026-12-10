"""
=====================================================================
DFS / Depth-First Search
---------------------------------------------------------------------
Uses a stack (recursive calls or an explicit stack).
Time:  O(V + E)
Space: O(V)
=====================================================================
"""


def dfs_recursive(graph: dict, start, visited: set = None, order: list = None) -> list:
    if visited is None:
        visited, order = set(), []
    visited.add(start)
    order.append(start)

    for neighbor in graph.get(start, []):
        if neighbor not in visited:
            dfs_recursive(graph, neighbor, visited, order)

    return order


def dfs_iterative(graph: dict, start) -> list:
    visited, order = set(), []
    stack = [start]

    while stack:
        node = stack.pop()
        if node in visited:
            continue

        visited.add(node)
        order.append(node)

        # Reverse to match the recursive traversal order.
        for neighbor in reversed(graph.get(node, [])):
            if neighbor not in visited:
                stack.append(neighbor)

    return order


if __name__ == "__main__":
    graph = {
        "A": ["B", "C"],
        "B": ["D", "E"],
        "C": ["F"],
        "D": [],
        "E": ["F"],
        "F": [],
    }
    print(dfs_recursive(graph, "A"))  # ['A','B','D','E','F','C']
    print(dfs_iterative(graph, "A"))  # ['A','B','D','E','F','C']
