# JS-ASSIGNMENT-fwd-
q1)Iterate through all numbers from L to R
Check:  Divisible by K
Does not contain digit 0
Sum of digits is prime
Count valid numbers

Time Complexity:
O((R − L) × d), where d = number of digits (log₁₀N)

q2) Perform transformation exactly 3 times:

Even → (current / 2 + seed)

Odd → (current * 3 − seed)

Check:

Final number is 3-digit

Middle digit equals seed

Time Complexity:
O(1)

q3)Try all X from 0 to 100000

For each:

Check if N + X is palindrome

Check divisibility by K

Return smallest valid X

**Time Complexity:**
O(100000 × d)


q4)Compute fare step-by-step:

Base + distance cost

Add penalties (late, distance)

Adjust using seed

Round up to nearest multiple of 5

Time Complexity:
O(1)


q5)Keep adding numbers from 1 onward

Skip numbers divisible by (seed + 2)

Stop when sum ≥ N

Time Complexity:
O(m), where m is the result value

###  q6)Compute score using formula

Apply constraints:

No negative score

Penalty if total submissions > 50

Decide PASS/FAIL
Time Complexity:
O(1)
