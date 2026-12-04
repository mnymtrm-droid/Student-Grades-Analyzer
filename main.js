const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const studentIdInput = document.getElementById("studentId");
const averageInput = document.getElementById("average");

const studentsTable = document.getElementById("studentsTable");
const graceTable = document.getElementById("graceTable");

const errorMessage = document.getElementById("errorMessage");
const graceMessage = document.getElementById("graceMessage");

let students = [
    { name: "Mona Mohammed", id: "106", average: 45 },
    { name: "Shahed", id: "102", average: 70 },
    { name: "Ahmed", id: "103", average: 48 },
    { name: "Sally", id: "101", average: 43 }
];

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

        students.push({
            name: name,
            id: id,
            average: average
        });

        errorMessage.innerText = "";
        studentForm.reset();

        displayStudents();
        displayGraceStudents();

    } catch (error) {
        errorMessage.innerText = error.message;
    }
};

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

function displayGraceStudents() {
    graceTable.innerHTML = "";

    const strugglingStudents = students.filter(function(student) {
        return student.average >= 40 && student.average <= 49;
    });

    const studentsAfterGrace = strugglingStudents.map(function(student) {
        return {
            name: student.name,
            id: student.id,
            oldAverage: student.average,
            newAverage: Math.min(student.average + 5, 50)
        };
    });

    const totalAfterGrace = studentsAfterGrace.reduce(function(total, student) {
        return total + student.newAverage;
    }, 0);

    const averageAfterGrace = studentsAfterGrace.length > 0
        ? totalAfterGrace / studentsAfterGrace.length
        : 0;

    if (studentsAfterGrace.length === 0) {
        graceMessage.innerText = "No students need grace.";
        return;
    }

    studentsAfterGrace.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.oldAverage}</td>
            <td>${student.newAverage}</td>
        `;

        graceTable.appendChild(row);
    });

    graceMessage.innerText =
        "Total after grace: " + totalAfterGrace +
        " | Average after grace: " + averageAfterGrace.toFixed(2);
}

displayStudents();
displayGraceStudents();
