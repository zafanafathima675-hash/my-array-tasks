
let salaries = [50000, 60000, 40000, 35000, 45000];
let performance = [95, 80, 60, 45, 90];

let totalSalary = 0;
let employeeNumber = 0;
let index = 0;

for (let salary of salaries) {

    employeeNumber++;

    let score = performance[index];
    let increment = 0;

    console.log("Employee " + employeeNumber);
    console.log("Original Salary: Rs." + salary);
    console.log("Performance Score: " + score);

    if (score >= 90) {
        increment = salary * 15 / 100;
    }
    else if (score >= 70) {
        increment = salary * 10 / 100;
    }
    else if (score >= 50) {
        increment = salary * 5 / 100;
    }
    else {
        increment = 0;
    }

    let updatedSalary = salary + increment;

    console.log("Increment: Rs." + increment);
    console.log("Updated Salary: Rs." + updatedSalary);

    totalSalary = totalSalary + updatedSalary;

    console.log("----------------------");

    index++;
}

console.log("Total Salary Expenditure: Rs." + totalSalary);
