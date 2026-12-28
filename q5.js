let students = [
    [80, 65],
    [60, 80],
    [90, 35],
    [75, 40],
    [85, 55]
];

let eligibleCount = 0;
let studentNumber = 0;

for (let student of students) {

    studentNumber++;

    let attendance = student[0];
    let assignmentMarks = student[1];

    console.log("Student " + studentNumber);

    if (attendance >= 75 && assignmentMarks >= 40) {

        console.log("Eligible for Final Examination");

        eligibleCount++;

    }
    else {

        console.log("Not Eligible for Final Examination");

    }

    console.log("------------------");
}

console.log("Total Eligible Students: " + eligibleCount);