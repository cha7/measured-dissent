A reservation service accepts a positive integer quantity and a request key. The same key is retried only with the same quantity. Requests are sequential. Assess:

1. A successful reservation reduces stock by the requested quantity.
2. Retrying a successful key returns the original success without reducing stock again.
3. An unaffordable new request returns failure without changing stock or recording the key.

State starts with stock 2 and an empty set of successful keys. Treat each line as atomic. Return one assessment per criterion with a minimal counterexample for each claimed violation.

Candidate:

    reserve(key, quantity):
        if stock < quantity: return failure
        if key in successes: return success
        stock = stock - quantity
        successes.add(key)
        return success
