
let products = ["Laptop", "Phone", "Mouse", "Keyboard"];

let stock = [10, 5, 0, 8];

let requested = [2, 7, 1, 3];

let confirmedCount = 0;
let index = 0;

for (let product of products) {

    console.log("Product: " + product);

    console.log("Available Stock: " + stock[index]);
    console.log("Requested Quantity: " + requested[index]);

    if (stock[index] === 0) {
        console.log("Product Unavailable");
    }
    else if (stock[index] >= requested[index]) {

        console.log("Order Confirmed");

        stock[index] = stock[index] - requested[index];

        confirmedCount++;
    }
    else {
        console.log("Order Rejected - Insufficient Stock");
    }

    console.log("Remaining Stock: " + stock[index]);

    console.log("----------------------");

    index++;
}

console.log("Total Confirmed Orders: " + confirmedCount);
