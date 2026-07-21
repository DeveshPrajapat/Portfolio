const roles = [
"Data Analyst",
"Python Developer",
"Power BI Developer",
"FastAPI Developer"
];

let i = 0;

setInterval(() => {
document.querySelector(".text h3").innerHTML = roles[i];
i = (i + 1) % roles.length;
},2000);