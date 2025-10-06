// function changeimage() {
//     let image = document.querySelector("img")

//     if (image.getAttribute("src") == "./1.png"){
//         image.setAttribute('src', './2.png') 

//     }
//     else{
//         image.setAttribute('src', './1.png')
//     }
// }

// console.log("fUNCTION.JS");

function changeimage() {
    let img = document.querySelector("img")

    switch (img.getAttribute("src")){
        case "1.png":
            img.src = "2.png";
            break;
        case "2.png":
            img.src = "3.png";
            break;
        case "3.png":
            img.src = "1.png";
            break;
            default:
                img.src = "1.png";
    }
}

console.log("function.js");

let heading = document.createElement("h1");
heading.innerText = "This is the heading 1";
console.log(heading);

// document.body.appendChild(heading); 
document.body.prepend(heading);

let para = document.querySelector("p");
let newnode = document.createElement


