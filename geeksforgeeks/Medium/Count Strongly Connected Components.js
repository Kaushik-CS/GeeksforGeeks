
class Solution:
    def countSCC(self, adj):
        n = len(adj)
        visited = [False] * n
        stack = []

        # First DFS
        def dfs1(node):
            visited[node] = True

            for nei in adj[node]:
                if not visited[nei]:
                    dfs1(nei)

            stack.append(node)

        for i in range(n):
            if not visited[i]:
                dfs1(i)

        # Reverse graph
        rev = [[] for _ in range(n)]

        for i in range(n):
            for nei in adj[i]:
                rev[nei].append(i)

        # Second DFS
        visited = [False] * n

        def dfs2(node):
            visited[node] = True

            for nei in rev[node]:
                if not visited[nei]:
                    dfs2(nei)

        count = 0

        while stack:
            node = stack.pop()

            if not visited[node]:
                dfs2(node)
                count += 1

        return count
