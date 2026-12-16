
from collections import deque

class Solution:
    def isEulerCircuit(self, adj):
        n = len(adj)

        odd = 0
        for i in range(n):
            if len(adj[i]) % 2 != 0:
                odd += 1

        if odd > 2:
            return 0

        start = -1
        for i in range(n):
            if adj[i]:
                start = i
                break

        if start == -1:
            return 2

        visited = [False] * n
        q = deque([start])
        visited[start] = True

        while q:
            u = q.popleft()

            for v in adj[u]:
                if not visited[v]:
                    visited[v] = True
                    q.append(v)

        for i in range(n):
            if adj[i] and not visited[i]:
                return 0

        if odd == 0:
            return 2
        elif odd == 2:
            return 1

        return 0
