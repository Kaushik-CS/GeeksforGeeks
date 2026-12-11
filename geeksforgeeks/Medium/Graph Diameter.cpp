
from collections import deque

class Solution:
    def diameter(self, adj):
        n = len(adj)

        def bfs(start):
            dist = [-1] * n
            q = deque([start])
            dist[start] = 0

            farthest = start

            while q:
                node = q.popleft()

                if dist[node] > dist[farthest]:
                    farthest = node

                for nei in adj[node]:
                    if dist[nei] == -1:
                        dist[nei] = dist[node] + 1
                        q.append(nei)

            return farthest, dist[farthest]

        endpoint, _ = bfs(0)

        _, diameter = bfs(endpoint)

        return diameter
