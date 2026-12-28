
let patients = [1, 3, 2, 1, 4, 2, 1];

let emergencyCount = 0;
let patientNumber = 0;

for (let priority of patients) {

    patientNumber++;

    console.log("Patient: " + patientNumber);

    if (priority === 1) {

        console.log("Critical Emergency");
        emergencyCount++;

    }
    else if (priority === 2) {

        console.log("High Priority");

    }
    else if (priority === 3) {

        console.log("Normal Priority");

    }
    else if (priority === 4) {

        console.log("Low Priority");

    }

}

console.log("Total Emergency Patients: " + emergencyCount);
