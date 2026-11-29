// Get HTML Elements
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const studentIdInput = document.getElementById("studentId");
const averageInput = document.getElementById("average");

const studentsTable = document.getElementById("studentsTable");
const graceTable = document.getElementById("graceTable");

const errorMessage = document.getElementById("errorMessage");
const graceMessage = document.getElementById("graceMessage");


// Students Data
let students = [
    { name: "Mona Mohammed", id: "106", average: 45 },
    { name: "Sally", id: "101", average: 43 },
    { name: "Shahed", id: "102", average: 70 },
    { name: "Ahmed", id: "103", average: 48 },
    { name: "Ali", id: "104", average: 35 },
    { name: "Hoda", id: "107", average: 55 },
    { name: "Youssef", id: "108", average: 41 },
    { name: "Laila", id: "109", average: 85 }
];


// Add New Student
studentForm.onsubmit = function(event) {
    event.preventDefault();

    try {
        const name = studentNameInput.value.trim();
        const id = studentIdInput.value.trim();
        const averageValue = averageInput.value.trim();

        if (name === "") {
            throw new Error("Student name is required!");
        }

        if (id === "") {
            throw new Error("Student ID is required!");
        }

        if (averageValue === "") {
            throw new Error("Average is required!");
        }

        const average = Number(averageValue);

        if (!Number.isFinite(average) || average < 0 || average > 100) {
            throw new Error("Average must be between 0 and 100!");
        }

        const studentExists = students.some(function(student) {
            return student.id === id;
        });

        if (studentExists) {
            throw new Error("Student ID already exists!");
        }

        const student = {
            name: name,
            id: id,
            average: average
        };

        students.push(student);

        errorMessage.innerText = "";
        studentForm.reset();

        displayStudents();
        displayGraceStudents();

    } catch (error) {
        errorMessage.innerText = error.message;
    }
};


// Display All Students
function displayStudents() {
    studentsTable.innerHTML = "";

    students.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.average}</td>
        `;

        studentsTable.appendChild(row);
    });
}


// Display Students Who Need Grace
function displayGraceStudents() {
    graceTable.innerHTML = "";

    const strugglingStudents = students.filter(function(student) {
        return student.average >= 40 && student.average <= 49;
    });

    if (strugglingStudents.length === 0) {
        graceMessage.innerText = "No students need grace.";
        return;
    }

    graceMessage.innerText = "";

    strugglingStudents.forEach(function(student) {
        const newAverage = Math.min(student.average + 5, 50);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.average}</td>
            <td>${newAverage}</td>
        `;

        graceTable.appendChild(row);
    });
}


// Run Functions
displayStudents();
displayGraceStudents();