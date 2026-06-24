// Student Data (ARRAY OF OBJECTS)
const students = [
    {
        id: 1,
        name: "Wafa",
        age: 22,
        course: "JavaScript",
        address: { city: "Islamabad" }
    },
    {
        id: 2,
        name: "Ali",
        age: 21,
        course: "React"
        // address missing (optional chaining demo)
    },
    {
        id: 3,
        name: "Ayesha",
        age: 23,
        course: "Python",
        address: { city: "Lahore" }
    },
    {
        id: 4,
        name: "Alina",
        age: 21,
        course: "React",
        address: { city: "Rawalpindi" }
    },
    {
        id: 5,
        name: "Hamna",
        age: 22,
        course: "SQL",
        address: { city: "Lahore" }
    },
    {
        id: 6,
        name: "Ali",
        age: 26,
        course: "ReactNative"
        // address missing (optional chaining demo)
    },
    {
        id: 7,
        name: "Saba",
        age: 21,
        course: "PHP",
        address: { city: "Karachi" }
    },
    {
        id: 8,
        name: "Hussain",
        age: 19,
        course: "HTML",
        address: { city: "Lahore" }
    },
    {
        id: 9,
        name: "Ahmad",
        age: 25,
        course: "SQL"
        // address missing (optional chaining demo)
    },
    {
        id: 10,
        name: "Hassan",
        age: 20,
        course: "Python",
        address: { city: "Islamabad" }
    },
    {
        id: 11,
        name: "Usman",
        age: 25,
        course: "Data Science",
        address: { city: "Islamabad" }
    },
    {
        id: 12,
        name: "Zain",
        age: 21,
        course: "Cyber Security"
    },
    {
        id: 13,
        name: "Mariam",
        age: 24,
        course: "UI/UX Design",
        address: { city: "Lahore" }
    },
    {
        id: 14,
        name: "Bilal",
        age: 23,
        course: "Angular",
        address: { city: "Karachi" }
    },
    {
        id: 15,
        name: "Noor",
        age: 20,
        course: "Flutter"
    },
    {
        id: 16,
        name: "Abdullah",
        age: 22,
        course: "C++",
        address: { city: "Rawalpindi" }
    },
    {
        id: 17,
        name: "Iqra",
        age: 21,
        course: "Artificial Intelligence",
        address: { city: "Islamabad" }
    },
    {
        id: 18,
        name: "Taha",
        age: 24,
        course: "DevOps",
        address: { city: "Karachi" }
    },
    {
        id: 19,
        name: "Laiba",
        age: 22,
        course: "MongoDB",
        address: { city: "Lahore" }
    },
    {
        id: 20,
        name: "Kashif",
        age: 26,
        course: "Cloud Computing"
    }
];


// ELEMENTS
const searchBtn = document.getElementById("searchBtn");
const backBtn = document.getElementById("backBtn");
const searchSection = document.getElementById("searchSection");
const detailsSection = document.getElementById("detailsSection");
const output = document.getElementById("output");


// REST PARAMETER FUNCTION (clean version)
function showInfo(student) {
    const { id, name, age, course } = student;

    return `
        <p><b>ID:</b> ${id}</p>
        <p><b>Name:</b> ${name}</p>
        <p><b>Age:</b> ${age}</p>
        <p><b>Course:</b> ${course}</p>
    `;
}


// SEARCH BUTTON
searchBtn.addEventListener("click", () => {

    const id = Number(document.getElementById("studentId").value);

    const student = students.find(s => s.id === id);

    if (!student) {
        alert("Student Not Found");
        return;
    }

    // DESTRUCTURING
    const { address } = student;

    // SPREAD OPERATOR (create new object)
    const updatedStudent = {
        ...student,
        status: "Active"
    };

    // OPTIONAL CHAINING
    const city = address?.city;

    // OUTPUT (NO DUPLICATION)
    output.innerHTML = `
        <h3>Student Details</h3>

        ${showInfo(student)}

        <hr>

        <p><b>Status:</b> ${updatedStudent.status}</p>

        <p><b>City:</b> ${city ?? "Not Available"}</p>
    `;

    // UI SWITCH (SEARCH → DETAILS)
    searchSection.classList.add("hidden");
    detailsSection.classList.remove("hidden");
});


// BACK BUTTON
backBtn.addEventListener("click", () => {

    detailsSection.classList.add("hidden");
    searchSection.classList.remove("hidden");

    document.getElementById("studentId").value = "";
});