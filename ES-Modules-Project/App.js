// IMPORTS

import { students } from "./data.js";

import { showStudent } from "./ui.js";


// ELEMENTS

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


// SEARCH

searchBtn.addEventListener(
    "click",
    () => {

        const id = Number(
            document.getElementById(
                "studentId"
            ).value
        );

        const student =
        students.find(
            s => s.id === id
        );

        if(!student){

            alert(
                "Student Not Found"
            );

            return;
        }

        output.innerHTML =
        showStudent(student);

        searchSection.classList.add(
            "hidden"
        );

        detailsSection.classList.remove(
            "hidden"
        );
    }
);


// BACK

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