let products = [
    ["Milk", "2026-12-20"],
    ["Bread", "2026-12-24"],
    ["Butter", "2026-12-27"],
    ["Cheese", "2027-01-10"],
    ["Yogurt", "2026-12-26"]
];

let expiredCount = 0;

let today = new Date("2026-12-24");
let fiveDaysLater = new Date("2026-12-29");

for (let product of products) {

    let productName = product[0];
    let expiryDate = new Date(product[1]);

    console.log("Product Name: " + productName);
    console.log("Expiry Date: " + product[1]);

    if (expiryDate < today) {

        console.log("Expired");
        expiredCount++;

    }
    else if (expiryDate.getTime() === today.getTime()) {

        console.log("Expires Today");

    }
    else if (expiryDate <= fiveDaysLater) {

        console.log("Expiring Soon");

    }
    else {

        console.log("Safe");

    }

    console.log("----------------------");
}

console.log("Total Expired Products: " + expiredCount);