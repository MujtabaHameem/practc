function writeDetails() {
    let new1 = document.querySelector("#gap1").value;
    let new2 = document.querySelector("#gap2").value;
    let new3 = document.querySelector("#gap3").value;
    let new4 = document.querySelector("#gap4").value;
    let new5 = document.querySelector("#gap5").value;
    let new6 = document.querySelector("#gap6").value;
    document.getElementById("submition").innerHTML = new1 + " " + new2 + " " + new3;
    document.getElementById("submition2").innerHTML = new4;
    document.getElementById("submition3").innerHTML = new5
    document.getElementById("submition4").innerHTML = new6
}
console.log("hello")

function myform(event) {
    event.preventDefault();
    console.log("Form submission prevented.");
}

// document.getElementById("myForm").addEventListener("submit", myform);