let vehicles = [
    ["Vehicle 1", "CAR-101"],
    ["Vehicle 2", "CAR-102"],
    ["Vehicle 3", "BIKE-103"],
    ["Vehicle 4", "CAR-104"],
    ["Vehicle 5", "BIKE-105"]
];

let availableSpaces = 3;
let successfulEntries = 0;

for (let vehicle of vehicles) {

    let vehicleName = vehicle[0];
    let vehicleNumber = vehicle[1];

    console.log("Vehicle Name: " + vehicleName);
    console.log("Vehicle Number: " + vehicleNumber);

    if (availableSpaces > 0) {

        console.log("Parking Allowed");

        availableSpaces--;

        successfulEntries++;

    }
    else {

        console.log("Parking Full - Entry Not Allowed");

    }

    console.log("Remaining Parking Spaces: " + availableSpaces);
    console.log("--------------------------");
}

console.log("Total Successful Entries: " + successfulEntries);
console.log("Total Remaining Spaces: " + availableSpaces);