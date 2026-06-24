// Constructor Function

function Student(id, name, age, course) {

    this.id = id;
    this.name = name;
    this.age = age;
    this.course = course;
}


// Prototype Method

Student.prototype.greet = function() {

    return `Hello, I am ${this.name}`;
};


// Prototype Method

Student.prototype.study = function() {

    return `${this.name} is studying ${this.course}`;
};



// Student Objects

const students = [

    new Student(
        1,
        "Wafa",
        22,
        "JavaScript"
    ),

    new Student(
        2,
        "Ali",
        21,
       "React"
    ),
        
    new Student(
        3,
        "Ayesha",
        23,
        "Python"
    ),

    new Student(
        4,
        "Ahmed",
        24,
        "SQL"
    ),

    new Student(
        5,
        "Hamna",
        22,
        "HTML & CSS"
    ),

    new Student(
        6,
        "Hassan",
        20,
        "Java"
    ),
    
    new Student(
        7,
        "Saba",
        21,
        "PHP"
    ),

    new Student(
        8,
        "Hussain",
        19,
        "Node.js"
    ),

    new Student(
        9,
        "Alina",
        23,
        "React Native"
    ),

    new Student(
        10,
        "Fatima",
        22,
        "Machine Learning"
    ),

    new Student(
        11,
        "Usman",
        25,
        "Data Science"
    ),

    new Student(
        12,
        "Zain",
        21,
        "Cyber Security"
    ),
    
    new Student(
        13,
        "Mariam",
        24,
        "UI/UX Design"
    ),
    
    new Student(
        14,
        "Bilal",
        23,
        "Angular"
    ),

    new Student(
        15,
        "Noor",
        20,
        "Flutter"
    ),

    new Student(
        16,
        "Abdullah",
        22,
        "C++"
    ),
    
    new Student(
        17,
        "Iqra",
        21,
        "Artificial Intelligence"
    ),
    
    new Student(
        18,
        "Taha",
        24,
        "DevOps"
    ),

    new Student(
        19,
        "Laiba",
         22,
        "MongoDB"
    ),

    new Student(
        20,
        "Kashif",
        26,
        "Cloud Computing"
    )
];



const searchBtn =
document.getElementById("searchBtn");

const backBtn =
document.getElementById("backBtn");

const searchSection =
document.getElementById("searchSection");

const detailsSection =
document.getElementById("detailsSection");

const output =
document.getElementById("output");



// Search Student

searchBtn.addEventListener(
    "click",
    () => {

        const id =
        Number(
            document.getElementById("studentId").value
        );

        const student =
        students.find(
            s => s.id === id
        );

        if(student){

            output.innerHTML = `

            <p><b>ID:</b> ${student.id}</p>

            <p><b>Name:</b> ${student.name}</p>

            <p><b>Age:</b> ${student.age}</p>

            <p><b>Course:</b> ${student.course}</p>

            <hr>

            <p>${student.greet()}</p>

            <p>${student.study()}</p>

            <hr>

            <p>
            hasOwnProperty("greet")
            =
            ${student.hasOwnProperty("greet")}
            </p>

            <p>
            "greet" in student
            =
            ${"greet" in student}
            </p>

            `;

            searchSection.classList.add(
                "hidden"
            );

            detailsSection.classList.remove(
                "hidden"
            );

        }

        else{

            alert(
                "Student Not Found"
            );
        }
    }
);



// Back Button

backBtn.addEventListener(
    "click",
    () => {

        detailsSection.classList.add(
            "hidden"
        );

        searchSection.classList.remove(
            "hidden"
        );

        document.getElementById(
            "studentId"
        ).value = "";

    }
);