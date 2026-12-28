
class Solution:
    def subarrayRanges(self, arr):
        n = len(arr)

        def get_sum(is_max):
            stack = []
            total = 0

            for i in range(n + 1):
                while stack and (
                    i == n or
                    (arr[stack[-1]] < arr[i] if is_max
                     else arr[stack[-1]] > arr[i])
                ):
                    mid = stack.pop()
                    left = stack[-1] if stack else -1
                    right = i

                    total += arr[mid] * (mid - left) * (right - mid)

                stack.append(i)

            return total

        return get_sum(True) - get_sum(False)
