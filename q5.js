Keep adding numbers from 1 onward
Skip numbers divisible by (seed + 2)
Stop when sum ≥ N

Time Complexity:
O(m), where m is the result value

CODE-

let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let m = 0;
let sum = 0;
let divisor = seed + 2;

while (sum < N) {
    m++;
    if (m % divisor !== 0) {
        sum += m;
    }
}

alert(m + " " + sum);