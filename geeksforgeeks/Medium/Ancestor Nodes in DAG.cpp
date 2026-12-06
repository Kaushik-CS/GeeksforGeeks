
class Solution:
    def findAncestors(self, adj):
        V = len(adj)
        ans = [[] for _ in range(V)]

        for src in range(V):
            vis = [False] * V
            stack = [src]
            vis[src] = True

            while stack:
                node = stack.pop()

                for nxt in adj[node]:
                    if not vis[nxt]:
                        vis[nxt] = True
                        ans[nxt].append(src)
                        stack.append(nxt)

        return ans
