class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        events = []  # (location, change in passengers)
        for passengers, start, end in trips:
            events.append((start, passengers))
            events.append((end, -passengers))
        # Sorting tuples puts drop-offs (negative changes) first at the same location.
        events.sort()
        inside = 0
        for _, change in events:
            inside += change
            if inside > capacity:
                return False
        return True
