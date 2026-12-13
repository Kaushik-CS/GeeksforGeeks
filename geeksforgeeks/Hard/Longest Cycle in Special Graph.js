
class Solution:
    def longestCycle(self, adj):
        V = len(adj)
        visited = [-1] * V
        ans = -1

        for i in range(V):
            if visited[i] != -1:
                continue

            curr = i
            step = 0
            path = {}

            while curr != -1 and visited[curr] == -1:
                visited[curr] = 1
                path[curr] = step
                step += 1

                if len(adj[curr]) == 0:
                    curr = -1
                else:
                    curr = adj[curr][0]

            if curr != -1 and curr in path:
                ans = max(ans, step - path[curr])

        return ans
