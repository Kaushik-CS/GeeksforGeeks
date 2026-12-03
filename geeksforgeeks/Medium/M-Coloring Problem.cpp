
class Solution:

    def isSafe(self, node, col, color, adj):
        for neighbor in adj[node]:
            if color[neighbor] == col:
                return False
        return True

    def solve(self, node, V, m, color, adj):
        if node == V:
            return True

        for col in range(1, m + 1):
            if self.isSafe(node, col, color, adj):
                color[node] = col

                if self.solve(node + 1, V, m, color, adj):
                    return True

                color[node] = 0

        return False

    def graphColoring(self, adj, m):
        V = len(adj)
        color = [0] * V

        return self.solve(0, V, m, color, adj)
