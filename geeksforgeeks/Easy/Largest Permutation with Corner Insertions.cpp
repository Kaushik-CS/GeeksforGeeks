
from collections import deque

class Solution:
    def largestPermutation(self, arr):
        ans = deque()

        for x in arr:
            if not ans or x >= ans[0]:
                ans.appendleft(x)
            else:
                ans.append(x)

        return list(ans)
