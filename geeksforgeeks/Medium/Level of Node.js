from collections import deque

 class Solution:
     def nodeLevel(self, adj, x):
         V = len(adj)

         visited = [False] * V
         q = deque([(0, 0)])
         visited[0] = True

         while q:
             node, level = q.popleft()

             if node == x:
                 return level

             for neighbour in adj[node]:
                 if not visited[neighbour]:
                     visited[neighbour] = True
                     q.append((neighbour, level + 1))

         return -1
