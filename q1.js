
let orders = [
    ["Hamna", "Pending"],
    ["Ayesha", "Shipped"],
    ["Fathima", "Processing"],
    ["Sara", "Delivered"],
    ["Nisha", "Cancelled"]
];

let cancelCount = 0;

for (let order of orders) {

    let customerName = order[0];
    let status = order[1];

    console.log("Customer Name: " + customerName);
    console.log("Order Status: " + status);

    if (status === "Pending" || status === "Processing") {

        console.log("Order can be cancelled");
        cancelCount++;

    }
    else if (status === "Shipped") {

        console.log("Cannot cancel - Already Shipped");

    }
    else if (status === "Delivered") {

        console.log("Cannot cancel - Already Delivered");

    }
    else if (status === "Cancelled") {

        console.log("Already Cancelled");

    }

    console.log("-------------------");
}

console.log("Total Eligible Orders: " + cancelCount);
