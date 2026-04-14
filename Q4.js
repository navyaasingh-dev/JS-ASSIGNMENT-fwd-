Compute fare step-by-step:
Base + distance cost
Add penalties (late, distance)
Adjust using seed
Round up to nearest multiple of 5

Time Complexity:
O(1)

CODE-
let base = parseInt(prompt("Enter base:"));
let distance = parseInt(prompt("Enter distance:"));
let minutesLate = parseInt(prompt("Enter minutesLate:"));
let seed = parseInt(prompt("Enter seed:"));

let fare = base + 7 * distance;

if (minutesLate > 15) {
    fare += 20;
}

if (distance > 10) {
    fare += Math.floor(fare * 0.10);
}

if (seed % 2 === 1) {
    fare -= seed;
} else {
    fare += seed;
}

// Round up to nearest multiple of 5
fare = Math.ceil(fare / 5) * 5;

alert(fare);