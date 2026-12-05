 // ==================================================
// 1. Parent Class
// ==================================================

class Person {

    constructor(name, age) {

        this.name = name;

        this.age = age;

    }


    introduce() {

        return `My name is ${this.name}`;

    }

}


// ==================================================
// 2. Student Class
// ==================================================

class Student extends Person {

    // Private Property
    #marks;


    constructor(name, age, course, marks) {

        // Parent Constructor
        super(name, age);

        this.course = course;

        this.#marks = marks;

    }


    // Get Marks

    getMarks() {

        return this.#marks;

    }


    // Set Marks

    setMarks(marks) {

        this.#marks = marks;

    }


    // Get Status

    getStatus() {

        if (this.#marks >= 50) {

            return "Pass";

        }

        return "Fail";

    }


    // Calculate Result

    getResult() {

        return this.#marks >= 50
            ? "Passed"
            : "Failed";

    }


    // Method Overriding

    introduce() {

        return `${this.name} is a student.`;

    }

}


// ==================================================
// 3. Students Array
// ==================================================

let students = [];


// ==================================================
// 4. Get HTML Elements
// ==================================================

const studentForm =
    document.getElementById("studentForm");

const nameInput =
    document.getElementById("name");

const ageInput =
    document.getElementById("age");

const courseInput =
    document.getElementById("course");

const marksInput =
    document.getElementById("marks");

const studentTable =
    document.getElementById("studentTable");

const searchInput =
    document.getElementById("searchInput");

const message =
    document.getElementById("message");

const submitBtn =
    document.getElementById("submitBtn");

const cancelBtn =
    document.getElementById("cancelBtn");

const formTitle =
    document.getElementById("formTitle");


// ID for editing

let editId = null;


// ==================================================
// 5. Add Student
// ==================================================

studentForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            nameInput.value.trim();

        const age =
            Number(ageInput.value);

        const course =
            courseInput.value;

        const marks =
            Number(marksInput.value);


        // Validation

        if (
            name === "" ||
            ageInput.value === "" ||
            course === "" ||
            marksInput.value === ""
        ) {

            showMessage(
                "Please fill all fields.",
                "error"
            );

            return;

        }


        if (marks < 0 || marks > 100) {

            showMessage(
                "Marks must be between 0 and 100.",
                "error"
            );

            return;

        }


        // ==================================================
        // Edit Existing Student
        // ==================================================

        if (editId !== null) {

            const student =
                students.find(
                    student => student.id === editId
                );


            if (student) {

                student.name = name;

                student.age = age;

                student.course = course;

                student.setMarks(marks);

            }


            showMessage(
                "Student updated successfully!",
                "success"
            );


            editId = null;


            submitBtn.textContent =
                "Add Student";


            formTitle.textContent =
                "Add New Student";


            cancelBtn.style.display =
                "none";

        }


        // ==================================================
        // Add New Student
        // ==================================================

        else {

            const id =
                students.length + 1;


            const student =
                new Student(
                    name,
                    age,
                    course,
                    marks
                );


            student.id = id;


            students.push(student);


            showMessage(
                "Student added successfully!",
                "success"
            );

        }


        studentForm.reset();

        displayStudents();

        updateStatistics();

    }
);


// ==================================================
// 6. Display Students
// ==================================================

function displayStudents(data = students) {

    studentTable.innerHTML = "";


    if (data.length === 0) {

        studentTable.innerHTML = `

            <tr>

                <td colspan="7">
                    No students found.
                </td>

            </tr>

        `;

        return;

    }


    data.forEach(function(student) {

        const status =
            student.getStatus();


        const statusClass =
            status === "Pass"
                ? "pass"
                : "fail";


        studentTable.innerHTML += `

            <tr>

                <td>
                    ${student.id}
                </td>

                <td>
                    ${student.name}
                </td>

                <td>
                    ${student.age}
                </td>

                <td>
                    ${student.course}
                </td>

                <td>
                    ${student.getMarks()}
                </td>

                <td class="${statusClass}">
                    ${status}
                </td>

                <td>

                    <section class="actions">

                        <button
                            class="edit-btn"
                            onclick="editStudent(${student.id})"
                        >
                            Edit
                        </button>


                        <button
                            class="delete-btn"
                            onclick="deleteStudent(${student.id})"
                        >
                            Delete
                        </button>

                    </section>

                </td>

            </tr>

        `;

    });

}


// ==================================================
// 7. Edit Student
// ==================================================

function editStudent(id) {

    const student =
        students.find(
            student => student.id === id
        );


    if (!student) {

        return;

    }


    nameInput.value =
        student.name;

    ageInput.value =
        student.age;

    courseInput.value =
        student.course;

    marksInput.value =
        student.getMarks();


    editId = id;


    submitBtn.textContent =
        "Update Student";


    formTitle.textContent =
        "Edit Student";


    cancelBtn.style.display =
        "inline-block";

}


// ==================================================
// 8. Delete Student
// ==================================================

function deleteStudent(id) {

    students =
        students.filter(
            student => student.id !== id
        );


    displayStudents();

    updateStatistics();


    showMessage(
        "Student deleted successfully!",
        "success"
    );

}


// ==================================================
// 9. Search Student
// ==================================================

searchInput.addEventListener(
    "input",
    function() {

        const value =
            searchInput.value.toLowerCase();


        const result =
            students.filter(
                student =>
                    student.name
                        .toLowerCase()
                        .includes(value)
            );


        displayStudents(result);

    }
);


// ==================================================
// 10. Show All
// ==================================================

document
    .getElementById("showAllBtn")
    .addEventListener(
        "click",
        function() {

            searchInput.value = "";

            displayStudents();

        }
    );


// ==================================================
// 11. Cancel Edit
// ==================================================

cancelBtn.addEventListener(
    "click",
    function() {

        editId = null;

        studentForm.reset();


        submitBtn.textContent =
            "Add Student";


        formTitle.textContent =
            "Add New Student";


        cancelBtn.style.display =
            "none";

    }
);


// ==================================================
// 12. Statistics
// ==================================================

function updateStatistics() {

    document.getElementById(
        "totalStudents"
    ).textContent =
        students.length;


    const passed =
        students.filter(
            student =>
                student.getMarks() >= 50
        );


    const failed =
        students.filter(
            student =>
                student.getMarks() < 50
        );


    document.getElementById(
        "passedStudents"
    ).textContent =
        passed.length;


    document.getElementById(
        "failedStudents"
    ).textContent =
        failed.length;


    if (students.length === 0) {

        document.getElementById(
            "averageMarks"
        ).textContent = "0";

        return;

    }


    let total = 0;


    students.forEach(
        function(student) {

            total +=
                student.getMarks();

        }
    );


    const average =
        total / students.length;


    document.getElementById(
        "averageMarks"
    ).textContent =
        average.toFixed(1);

}


// ==================================================
// 13. Message
// ==================================================

function showMessage(text, type) {

    message.textContent = text;

    message.className =
        "message " + type;

    message.style.display =
        "block";


    setTimeout(
        function() {

            message.style.display =
                "none";

        },
        2500
    );

}


// ==================================================
// 14. Start Application
// ==================================================

displayStudents();

updateStatistics();