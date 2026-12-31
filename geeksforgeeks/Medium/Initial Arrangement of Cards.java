
class Solution:
    def rotation(self, n):
        tree = [0] * (n + 1)

        def update(i, val):
            while i <= n:
                tree[i] += val
                i += i & -i

        def kth(k):
            idx = 0
            bit = 1 << (n.bit_length() - 1)

            while bit:
                nxt = idx + bit
                if nxt <= n and tree[nxt] < k:
                    idx = nxt
                    k -= tree[nxt]
                bit >>= 1

            return idx + 1

        for i in range(1, n + 1):
            update(i, 1)

        ans = [0] * n
        pos = 0

        for k in range(1, n + 1):
            remaining = n - k + 1
            pos = (pos + k) % remaining
            idx = kth(pos + 1)
            ans[idx - 1] = k
            update(idx, -1)
            if remaining > 1:
                pos %= (remaining - 1)

        return ans
