let monthlyData = [
    ["January", 100000, 70000],
    ["February", 80000, 90000],
    ["March", 120000, 80000],
    ["April", 60000, 60000],
    ["May", 150000, 100000]
];

let totalIncome = 0;
let totalExpenses = 0;

let highestProfit = 0;
let highestProfitMonth = "";

for (let month of monthlyData) {

    let monthName = month[0];
    let income = month[1];
    let expenses = month[2];

    console.log("Month: " + monthName);
    console.log("Income: Rs." + income);
    console.log("Expenses: Rs." + expenses);

    totalIncome = totalIncome + income;
    totalExpenses = totalExpenses + expenses;

    let profitLoss = income - expenses;

    if (profitLoss > 0) {

        console.log("Profit: Rs." + profitLoss);

        if (profitLoss > highestProfit) {
            highestProfit = profitLoss;
            highestProfitMonth = monthName;
        }

    }
    else if (profitLoss < 0) {

        console.log("Loss: Rs." + Math.abs(profitLoss));

    }
    else {

        console.log("Break Even");

    }

    console.log("--------------------------");
}

console.log("Total Income: Rs." + totalIncome);
console.log("Total Expenses: Rs." + totalExpenses);

let overallResult = totalIncome - totalExpenses;

if (overallResult > 0) {
    console.log("Overall Profit: Rs." + overallResult);
}
else if (overallResult < 0) {
    console.log("Overall Loss: Rs." + Math.abs(overallResult));
}
else {
    console.log("Overall Break Even");
}

console.log("Highest Profit Month: " + highestProfitMonth);
console.log("Highest Profit Amount: Rs." + highestProfit);