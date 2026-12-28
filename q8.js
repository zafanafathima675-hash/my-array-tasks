
let foods = ["Rice", "Chicken", "Pizza", "Burger", "Pasta"];

let availableQuantity = [10, 5, 0, 8, 6];

let orderedQuantity = [3, 7, 2, 4, 2];

let confirmedCount = 0;
let orderNumber = 0;
let index = 0;

for (let food of foods) {

    orderNumber++;

    console.log("Order " + orderNumber);
    console.log("Food Item: " + food);

    console.log("Available Quantity: " + availableQuantity[index]);
    console.log("Ordered Quantity: " + orderedQuantity[index]);

    if (availableQuantity[index] === 0) {

        console.log("Item Out of Stock");

    }
    else if (availableQuantity[index] >= orderedQuantity[index]) {

        console.log("Order Confirmed");

        availableQuantity[index] =
            availableQuantity[index] - orderedQuantity[index];

        confirmedCount++;

    }
    else {

        console.log("Order Rejected - Insufficient Quantity");

    }

    console.log("Remaining Quantity: " + availableQuantity[index]);

    console.log("----------------------");

    index++;
}

console.log("Total Confirmed Orders: " + confirmedCount);
