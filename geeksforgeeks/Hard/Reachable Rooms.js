
class Solution:
    def reachableRooms(self, n, gates):
        adj = [[] for _ in range(n + 1)]
        rev = [[] for _ in range(n + 1)]

        for u, v in gates:
            adj[u].append(v)
            rev[v].append(u)

        visited = [False] * (n + 1)
        order = []

        # First DFS pass
        for start in range(1, n + 1):
            if visited[start]:
                continue

            stack = [(start, False)]

            while stack:
                u, done = stack.pop()

                if done:
                    order.append(u)
                    continue

                if visited[u]:
                    continue

                visited[u] = True
                stack.append((u, True))

                for v in adj[u]:
                    if not visited[v]:
                        stack.append((v, False))

        # Second DFS pass
        visited = [False] * (n + 1)
        comp_id = [-1] * (n + 1)
        sizes = []

        for u in reversed(order):
            if visited[u]:
                continue

            cid = len(sizes)
            size = 0
            stack = [u]
            visited[u] = True

            while stack:
                node = stack.pop()
                comp_id[node] = cid
                size += 1

                for v in rev[node]:
                    if not visited[v]:
                        visited[v] = True
                        stack.append(v)

            sizes.append(size)

        # Find sink SCCs
        outdegree = [False] * len(sizes)

        for u, v in gates:
            if comp_id[u] != comp_id[v]:
                outdegree[comp_id[u]] = True

        sinks = [i for i in range(len(sizes))
                 if not outdegree[i]]

        return sizes[sinks[0]] if len(sinks) == 1 else 0
