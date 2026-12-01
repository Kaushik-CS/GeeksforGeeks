class Solution:
    def isCycle(self, adj):
        V = len(adj)
        visited = [False] * V

        def dfs(node, parent):
            visited[node] = True

            for neighbour in adj[node]:
                if not visited[neighbour]:
                    if dfs(neighbour, node):
                        return True
                elif neighbour != parent:
                    return True

            return False

        for i in range(V):
            if not visited[i]:
                if dfs(i, -1):
                    return True

        return False