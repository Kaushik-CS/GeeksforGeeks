
from collections import deque

class Solution:
    def isBipartite(self, adj):
        V = len(adj)
        color = [-1] * V

        for i in range(V):
            if color[i] == -1:
                q = deque()
                q.append(i)
                color[i] = 0

                while q:
                    node = q.popleft()

                    for neighbor in adj[node]:
                        if color[neighbor] == -1:
                            color[neighbor] = 1 - color[node]
                            q.append(neighbor)

                        elif color[neighbor] == color[node]:
                            return False

        return True
