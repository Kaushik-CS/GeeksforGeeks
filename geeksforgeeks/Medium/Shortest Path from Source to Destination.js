
import heapq

class Solution:
    def shortestPath(self, adj, src, dest):
        n = len(adj)

        # Step 1: Dijkstra from destination
        dist = [float('inf')] * (n + 1)
        dist[dest] = 0

        pq = [(0, dest)]

        while pq:
            d, u = heapq.heappop(pq)

            if d != dist[u]:
                continue

            for v, w in adj[u - 1]:
                nd = d + w

                if nd < dist[v]:
                    dist[v] = nd
                    heapq.heappush(pq, (nd, v))

        # No path exists
        if dist[src] == float('inf'):
            return [-1]

        # Step 2: Reconstruct lexicographically smallest path
        path = [src]
        u = src

        while u != dest:
            candidates = []

            for v, w in adj[u - 1]:
                if dist[u] == w + dist[v]:
                    candidates.append(v)

            if not candidates:
                return [-1]

            u = min(candidates)
            path.append(u)

        return path
