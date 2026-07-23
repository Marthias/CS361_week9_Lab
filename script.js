// ===========================================
// TASK 1
// Grab & Change
// ===========================================

const heading = document.querySelector("#heading");
const paragraph = document.querySelector("#paragraph");

heading.textContent = "Week 9 JavaScript Lab Completed!";
paragraph.style.color = "blue";


// ===========================================
// TASK 2
// Click Counter
// ===========================================

let count = 0;

const counterBtn = document.querySelector("#counterBtn");
const countSpan = document.querySelector("#count");

counterBtn.addEventListener("click", () => {

    count++;

    countSpan.textContent = count;

});


// ===========================================
// TASK 3
// Toggle Theme
// ===========================================

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


// ===========================================
// TASK 4
// Build List From Data
// ===========================================

let courses = [

    "CS361",
    "CS353",
    "CS370",
    "CS320",
    "CS340"

];

const courseList = document.querySelector("#courseList");

function displayCourses(list){

    courseList.innerHTML = list
        .map(course => `<li>${course}</li>`)
        .join("");

}

displayCourses(courses);


// ===========================================
// TASK 4
// Add Course
// ===========================================

const addCourse = document.querySelector("#addCourse");

let courseNumber = 1;

addCourse.addEventListener("click", () => {

    const newCourse = document.createElement("li");

    newCourse.textContent = "NEW COURSE " + courseNumber++;

    courseList.appendChild(newCourse);

});


// ===========================================
// TASK 5
// Live Search
// ===========================================

const search = document.querySelector("#search");

search.addEventListener("input", () => {

    const text = search.value.toLowerCase();

    const filtered = courses.filter(course =>

        course.toLowerCase().includes(text)

    );

    displayCourses(filtered);

});


// ===========================================
// TASK 6
// Form Validation
// ===========================================

const form = document.querySelector("#signupForm");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const message = document.querySelector("#message");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    if(name===""){

        message.textContent="Name is required";

        message.style.color="red";

    }

    else if(!email.includes("@")){

        message.textContent="Enter a valid email";

        message.style.color="red";

    }

    else{

        message.textContent="Form submitted successfully";

        message.style.color="green";

    }

});