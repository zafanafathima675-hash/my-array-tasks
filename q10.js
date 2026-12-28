let bookings = [
    ["Customer 1", 2],
    ["Customer 2", 3],
    ["Customer 3", 1],
    ["Customer 4", 2],
    ["Customer 5", 1]
];

let availableRooms = 7;
let confirmedCount = 0;
let bookingNumber = 0;

for (let booking of bookings) {

    bookingNumber++;

    let customerName = booking[0];
    let requestedRooms = booking[1];

    console.log("Booking " + bookingNumber);
    console.log("Customer Name: " + customerName);
    console.log("Requested Rooms: " + requestedRooms);

    if (availableRooms >= requestedRooms) {

        console.log("Booking Confirmed");

        availableRooms = availableRooms - requestedRooms;

        confirmedCount++;

    }
    else {

        console.log("Booking Rejected - Insufficient Rooms");

    }

    console.log("Remaining Rooms: " + availableRooms);
    console.log("--------------------------");
}

console.log("Total Confirmed Bookings: " + confirmedCount);
console.log("Total Remaining Rooms: " + availableRooms);