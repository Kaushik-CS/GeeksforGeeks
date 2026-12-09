
import heapq

class Solution:
    def findMinCycle(self, adj):
        V = len(adj)
        INF = float('inf')

        graph = [[] for _ in range(V)]
        eid = 0

        for u in range(V):
            for v, w in adj[u]:
                if u < v:
                    graph[u].append((v, w, eid))
                    graph[v].append((u, w, eid))
                    eid += 1

        ans = INF

        for u in range(V):
            for v, w, edge_id in graph[u]:

                if u > v:
                    continue

                dist = [INF] * V
                dist[u] = 0
                pq = [(0, u)]

                while pq:
                    d, node = heapq.heappop(pq)

                    if d > dist[node]:
                        continue

                    for nxt, weight, idx in graph[node]:

                        if idx == edge_id:
                            continue

                        nd = d + weight

                        if nd < dist[nxt]:
                            dist[nxt] = nd
                            heapq.heappush(pq, (nd, nxt))

                if dist[v] != INF:
                    ans = min(ans, dist[v] + w)

        return ans
