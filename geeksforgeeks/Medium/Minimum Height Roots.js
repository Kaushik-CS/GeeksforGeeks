
from collections import deque

class Solution:
    def minHeightRoot(self, adj):
        V = len(adj)

        if V == 1:
            return [0]

        degree = [len(adj[i]) for i in range(V)]
        q = deque()

        for i in range(V):
            if degree[i] == 1:
                q.append(i)

        remaining = V

        while remaining > 2:
            size = len(q)
            remaining -= size

            for _ in range(size):
                node = q.popleft()

                for neighbor in adj[node]:
                    degree[neighbor] -= 1

                    if degree[neighbor] == 1:
                        q.append(neighbor)

        return list(q)
