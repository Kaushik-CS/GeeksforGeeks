
class Solution:
    def bitonicArray(self, n, l, r):
        d = r - l

        # Check maximum possible length
        if n > 2 * d + 1:
            return [-1]

        # Minimum elements required before peak
        left = max(1, n - 1 - d)

        # Elements after peak
        right = n - 1 - left

        ans = []

        # Strictly increasing portion
        for i in range(left):
            ans.append(r - left + i)

        # Peak
        ans.append(r)

        # Strictly decreasing portion
        for i in range(1, right + 1):
            ans.append(r - i)

        return ans
