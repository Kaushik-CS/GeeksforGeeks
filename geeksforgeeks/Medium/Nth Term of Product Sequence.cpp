
class Solution:
    def findNthTerm(self, n, arr):
        MOD = 10**9 + 7
        k = len(arr)

        f = [x % MOD for x in arr]

        product = 1
        for x in f:
            product = (product * x) % MOD

        for i in range(k, n + 1):
            f.append(product)

            if i < n:
                inv = pow(f[i - k], MOD - 2, MOD)
                product = (product * f[i]) % MOD
                product = (product * inv) % MOD

        return f[n]
