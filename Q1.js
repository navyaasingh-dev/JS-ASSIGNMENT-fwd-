Iterate through all numbers from L to R
Check:
Divisible by K
Does not contain digit 0
Sum of digits is prime
Count valid numbers

Time Complexity:
O((R − L) × d), where d = number of digits (log₁₀N)
let L = parseInt(prompt("Enter L:"));
let R = parseInt(prompt("Enter R:"));
let K = parseInt(prompt("Enter K:"));

CODE-

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}

let count = 0;

for (let x = L; x <= R; x++) {
    if (x % K !== 0) continue;

    let str = x.toString();
    if (str.includes('0')) continue;

    let sum = 0;
    for (let digit of str) sum += parseInt(digit);

    if (isPrime(sum)) count++;
}

alert(count);

