// STUDENT DATA
const students = [
    {
        id: 1,
        name: "Wafa",
        age: 22,
        course: "JavaScript"
    },
    {
        id: 2,
        name: "Ali",
        age: 21,
        course: "React"
    },
    {
        id: 3,
        name: "Ayesha",
        age: 23,
        course: "Python"
    },
    {
        id: 4,
        name: "Ahmed",
        age: 24,
        course: "SQL"
    },
    {
        id: 5,
        name: "Hamna",
        age: 22,
        course: "HTML & CSS"
    },
    {
        id: 6,
        name: "Hassan",
        age: 20,
        course: "Java"
    },
    {
        id: 7,
        name: "Saba",
        age: 21,
        course: "PHP"
    },
    {
        id: 8,
        name: "Hussain",
        age: 19,
        course: "Node.js"
    },
    {
        id: 9,
        name: "Alina",
        age: 23,
        course: "React Native"
    },
    {
        id: 10,
        name: "Fatima",
        age: 22,
        course: "Machine Learning"
    },
    {
        id: 11,
        name: "Usman",
        age: 25,
        course: "Data Science"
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
        course: "UI/UX Design"
    },
    {
        id: 14,
        name: "Bilal",
        age: 23,
        course: "Angular"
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
        course: "C++"
    },
    {
        id: 17,
        name: "Iqra",
        age: 21,
        course: "Artificial Intelligence"
    },
    {
        id: 18,
        name: "Taha",
        age: 24,
        course: "DevOps"
    },
    {
        id: 19,
        name: "Laiba",
        age: 22,
        course: "MongoDB"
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
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const searchSection = document.getElementById("searchSection");
const detailsSection = document.getElementById("detailsSection");
const output = document.getElementById("output");


// GENERATOR FUNCTION
function* studentGenerator(list) {
    for (let student of list) {
        yield student;
    }
}

let iterator = studentGenerator(students);


// SHOW FUNCTION
function showStudent(student) {
    return `
        <p><b>ID:</b> ${student.id}</p>
        <p><b>Name:</b> ${student.name}</p>
        <p><b>Age:</b> ${student.age}</p>
        <p><b>Course:</b> ${student.course}</p>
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

    output.innerHTML = showStudent(student);

    searchSection.classList.add("hidden");
    detailsSection.classList.remove("hidden");
});


// NEXT BUTTON (GENERATOR FLOW)
nextBtn.addEventListener("click", () => {

    const result = iterator.next();

    if (result.done) {
        output.innerHTML = `<h3>No More Students</h3>`;
        return;
    }

    output.innerHTML = showStudent(result.value);
});


// BACK BUTTON
backBtn.addEventListener("click", () => {

    detailsSection.classList.add("hidden");
    searchSection.classList.remove("hidden");

    document.getElementById("studentId").value = "";
});