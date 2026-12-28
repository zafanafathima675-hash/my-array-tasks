
let transactions = [60000, 25000, 5000, 75000, 15000];

let totalAmount = 0;
let highRiskCount = 0;

for (let amount of transactions) {

    console.log("Transaction Amount: Rs." + amount);

    totalAmount = totalAmount + amount;

    if (amount > 50000) {

        console.log("High Risk Transaction");
        highRiskCount++;

    }
    else if (amount >= 10000 && amount <= 50000) {

        console.log("Needs Verification");

    }
    else {

        console.log("Normal Transaction");

    }

    console.log("-------------------");
}

console.log("High Risk Count: " + highRiskCount);
console.log("Total Amount: Rs." + totalAmount);
