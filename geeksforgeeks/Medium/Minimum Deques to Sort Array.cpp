
class Solution:
    def minDeques(self, arr):
        n = len(arr)

        idx = sorted(range(n), key=lambda i: arr[i])

        peaks = 0

        for i in range(1, n - 1):
            if idx[i] > idx[i - 1] and idx[i] > idx[i + 1]:
                peaks += 1

        return peaks + 1
