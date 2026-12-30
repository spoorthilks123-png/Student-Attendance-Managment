
let students = [];

function addStudent() {

    let name = document.getElementById("name").value;
    let usn = document.getElementById("usn").value;

    if (name == "" || usn == "") {
        alert("Enter all details");
        return;
    }

    students.push({
        name: name,
        usn: usn,
        present: 0,
        absent: 0
    });

    document.getElementById("name").value = "";
    document.getElementById("usn").value = "";

    displayStudents();
}

function markAttendance(index, status) {

    if (status == "present") {
        students[index].present++;
    }
    else {
        students[index].absent++;
    }

    displayStudents();
}

function displayStudents() {

    let output = "";

    students.forEach((student, index) => {

        let total = student.present + student.absent;

        let percentage = total == 0
            ? 0
            : (student.present / total) * 100;

        output += `
        <tr>
            <td>${student.name}</td>
            <td>${student.usn}</td>

            <td>
                ${student.present}
                <button onclick="markAttendance(${index}, 'present')">
                Present
                </button>
            </td>

            <td>
                ${student.absent}
                <button onclick="markAttendance(${index}, 'absent')">
                Absent
                </button>
            </td>

            <td>${percentage.toFixed(2)}%</td>
        </tr>
        `;

    });

    document.getElementById("studentList").innerHTML = output;
}