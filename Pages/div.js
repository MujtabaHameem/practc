
// document.getElementsByClassName("diva")[0].style.backgroundColor = "black";
// document.getElementsByClassName("diva")[1].style.backgroundColor = "grey";
// document.getElementsByClassName("diva")[2].style.backgroundColor = "red";
// let diva = document.getElementsByClassName("diva");
let diva = document.querySelectorAll(".diva");
console.log(diva);
diva[0].style.backgroundColor = "black";
diva[1].style.backgroundColor = "grey";
diva[2].style.backgroundColor = "red";


let divs = document.createElement("div");
divs.innerText = "This is a new div";
divs.style.margin = "50px";
divs.style.fontWeight = "50px";
document.body.appendChild(divs);
console.log(divs);


divs.insertAdjacentHTML("beforebegin", "<h1>This is my website</h1>");
divs.insertAdjacentHTML("afterbegin", "<p>Hello i am mujtaba hameem and becoming  web developer</p>");
// divs.insertAdjacentHTML("beforebegin", "<h1>This is my website</h1>");

let head = document.getElementsByClassName("header");

// let mytimeout = setTimeout(() => {
//     alert("Hello World");
// }, 3000);
// clearTimeout(mytimeout);
let myinterval = setInterval(() => {
    alert("Hello World");
},2000);

clearInterval(myinterval);