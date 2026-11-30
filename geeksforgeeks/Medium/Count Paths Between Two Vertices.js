
class Solution:
    def countPaths(self, adj, u, v):
        MOD = 10**9 + 7
        V = len(adj)

        indegree = [0] * V

        for i in range(V):
            for j in adj[i]:
                indegree[j] += 1

        queue = []
        for i in range(V):
            if indegree[i] == 0:
                queue.append(i)

        topo = []

        while queue:
            node = queue.pop(0)
            topo.append(node)

            for nei in adj[node]:
                indegree[nei] -= 1
                if indegree[nei] == 0:
                    queue.append(nei)

        dp = [0] * V
        dp[v] = 1

        for node in reversed(topo):
            for nei in adj[node]:
                dp[node] = (dp[node] + dp[nei]) % MOD

        return dp[u]
