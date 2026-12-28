let issues = [
    ["ISS001", 1, 3, 2],
    ["ISS002", 2, 2, 4],
    ["ISS003", 3, 4, 3],
    ["ISS004", 1, 1, 2],
    ["ISS005", 4, 5, 4]
];

let criticalCount = 0;
let exceededCount = 0;

for (let issue of issues) {

    let issueID = issue[0];
    let priority = issue[1];
    let actualTime = issue[2];
    let expectedTime = issue[3];

    console.log("Issue ID: " + issueID);
    console.log("Priority: " + priority);
    console.log("Actual Resolution Time: " + actualTime + " hours");
    console.log("Expected Resolution Time: " + expectedTime + " hours");

    if (priority === 1) {

        console.log("Critical - Immediate Attention");

        criticalCount++;

        if (actualTime > 2) {
            console.log("Warning: Critical Issue Exceeded 2 Hours");
        }

    }
    else if (priority === 2) {
        console.log("High Priority");
    }
    else if (priority === 3) {
        console.log("Medium Priority");
    }
    else if (priority === 4) {
        console.log("Low Priority");
    }
    else {
        console.log("Invalid Priority");
    }

    if (actualTime > expectedTime) {

        console.log("Resolution Time Exceeded");

        exceededCount++;

    }
    else {
        console.log("Resolution Time Within Limit");
    }

    console.log("--------------------------");
}

console.log("Total Critical Issues: " + criticalCount);
console.log("Total Issues Exceeding Expected Time: " + exceededCount);