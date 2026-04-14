Try all X from 0 to 100000
For each:
Check if N + X is palindrome
Check divisibility by K
Return smallest valid X

Time Complexity:
O(100000 × d)
let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

CODE-

function isPalindrome(num) {
    let str = num.toString();
    return str === str.split('').reverse().join('');
}

let answer = -1;

for (let X = 0; X <= 100000; X++) {
    let val = N + X;

    if (val % K === 0 && isPalindrome(val)) {
        answer = X;
        break;
    }
}

alert(answer);