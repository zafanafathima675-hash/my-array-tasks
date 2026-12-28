let students = [
    ["Student 1", 85, 30000],
    ["Student 2", 75, 25000],
    ["Student 3", 90, 45000],
    ["Student 4", 80, 40000],
    ["Student 5", 65, 20000]
];

let selectedCount = 0;
let studentNumber = 0;

for (let student of students) {

    studentNumber++;

    let studentName = student[0];
    let marks = student[1];
    let familyIncome = student[2];

    console.log("Student Name: " + studentName);
    console.log("Examination Marks: " + marks);
    console.log("Family Income: Rs." + familyIncome);

    if (marks >= 80 && familyIncome <= 40000) {

        console.log("Scholarship Approved");

        selectedCount++;

    }
    else {

        console.log("Scholarship Rejected");

    }

    console.log("--------------------------");
}

console.log("Total Selected Students: " + selectedCount);