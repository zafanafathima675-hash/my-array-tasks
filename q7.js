
let expectedTimes = [2, 3, 4, 5, 2];
let actualTimes = [4, 3, 2, 8, 5];

let lateCount = 0;
let longestDelay = 0;
let longestDelivery = 0;
let deliveryNumber = 0;
let index = 0;

for (let actualTime of actualTimes) {

    deliveryNumber++;

    let expectedTime = expectedTimes[index];

    console.log("Delivery " + deliveryNumber);
    console.log("Expected Time: " + expectedTime + " hours");
    console.log("Actual Time: " + actualTime + " hours");

    if (actualTime > expectedTime) {

        console.log("Late Delivery");

        let delay = actualTime - expectedTime;

        console.log("Delay: " + delay + " hours");

        lateCount++;

        if (delay > longestDelay) {
            longestDelay = delay;
            longestDelivery = deliveryNumber;
        }

    }
    else if (actualTime === expectedTime) {
        console.log("Delivered On Time");
    }
    else {
        console.log("Early Delivery");
    }

    console.log("----------------------");

    index++;
}

console.log("Total Late Deliveries: " + lateCount);
console.log("Longest Delay: " + longestDelay + " hours");
console.log("Delivery with Longest Delay: " + longestDelivery);
