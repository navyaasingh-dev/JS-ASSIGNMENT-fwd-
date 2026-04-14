Perform transformation exactly 3 times:
Even → (current / 2 + seed)
Odd → (current * 3 − seed)
Check:
Final number is 3-digit
Middle digit equals seed

Time Complexity:
O(1)

CODE-

let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let current = N;

for (let i = 0; i < 3; i++) {
    if (current % 2 === 0) {
        current = current / 2 + seed;
    } else {
        current = current * 3 - seed;
    }
}

let result = "NO";

if (current >= 100 && current <= 999) {
    let middleDigit = Math.floor(current / 10) % 10;
    if (middleDigit === seed) {
        result = "YES";
    }
}

alert(result + ", " + current);