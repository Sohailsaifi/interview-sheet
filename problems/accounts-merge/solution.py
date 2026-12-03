from collections import defaultdict


class Solution:
    def accountsMerge(self, accounts: List[List[str]]) -> List[List[str]]:
        n = len(accounts)
        parent = list(range(n))  # every account starts as its own group
        group_size = [1] * n

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving: point to the grandparent
                x = parent[x]
            return x

        def union(x: int, y: int) -> None:
            a, b = find(x), find(y)
            if a == b:
                return
            if group_size[a] < group_size[b]:
                a, b = b, a
            parent[b] = a  # hang the smaller group under the larger one
            group_size[a] += group_size[b]

        owner = {}  # email -> first account that listed it
        for i, account in enumerate(accounts):
            for email in account[1:]:
                if email in owner:
                    union(i, owner[email])  # a shared email means the same person
                else:
                    owner[email] = i

        emails_of = defaultdict(list)  # group root -> all emails of that person
        for email, i in owner.items():
            emails_of[find(i)].append(email)
        return [[accounts[root][0]] + sorted(emails) for root, emails in emails_of.items()]
