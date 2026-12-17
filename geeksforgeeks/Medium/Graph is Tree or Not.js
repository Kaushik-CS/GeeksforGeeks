from collections import deque

class Solution:
    def isTree(self, V, edges):
        if len(edges) != V - 1:
            return False

        adj = [[] for _ in range(V)]

        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)

        visited = [False] * V
        q = deque([0])
        visited[0] = True

        count = 0

        while q:
            node = q.popleft()
            count += 1

            for nei in adj[node]:
                if not visited[nei]:
                    visited[nei] = True
                    q.append(nei)

        return count == V