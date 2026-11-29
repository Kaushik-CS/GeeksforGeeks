
from collections import deque

class Solution:
    def minEdges(self, adj, u, v):

        n = len(adj)

        dist = [-1] * n

        q = deque([u])
        dist[u] = 0

        while q:
            node = q.popleft()

            for neighbour in adj[node]:

                if dist[neighbour] == -1:
                    dist[neighbour] = dist[node] + 1
                    q.append(neighbour)

        return dist[v]
