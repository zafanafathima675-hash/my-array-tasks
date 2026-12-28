let customers = [
    ["Customer 1", 3],
    ["Customer 2", 7],
    ["Customer 3", 10],
    ["Customer 4", 4],
    ["Customer 5", 12]
];

let totalUsage = 0;
let limitReachedCount = 0;

for (let customer of customers) {

    let customerName = customer[0];
    let usage = customer[1];

    console.log("Customer Name: " + customerName);
    console.log("Data Usage: " + usage + " GB");

    totalUsage = totalUsage + usage;

    if (usage < 5) {
        console.log("Low Usage");
    }
    else if (usage >= 5 && usage <= 9) {
        console.log("Normal Usage");
    }
    else {
        console.log("Data Limit Reached");
        limitReachedCount++;
    }

    console.log("----------------------");
}

console.log("Total Customers Reached Data Limit: " + limitReachedCount);
console.log("Total Data Consumed: " + totalUsage + " GB");