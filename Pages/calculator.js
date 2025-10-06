var num1 = parseInt(document.getElementById("number1").value) || 0;
var num2 = parseInt(document.getElementById("number2").value) || 0;
function add() {
    // let num1 = parseInt(document.getElementById("number1").value) || 0;
    // let num2 = parseInt(document.getElementById("number2").value) || 0;
    document.getElementById("submition").innerText = num1 + num2;
}
function minus() {
    // let num1 = parseInt(document.getElementById("number1").value) || 0;
    // let num2 = parseInt(document.getElementById("number2").value) || 0;
    document.getElementById("submition").innerText = num1 - num2;
}
function multiply() {
    // let num1 = parseInt(document.getElementById("number1").value) || 0;
    // let num2 = parseInt(document.getElementById("number2").value) || 0;
    document.getElementById("submition").innerText = num1 * num2;
}
function divide() {
    // let num1 = parseInt(document.getElementById("number1").value) || 0;
    // let num2 = parseInt(document.getElementById("number2").value) || 0;
    document.getElementById("submition").innerText = num1 / num2;
}
function clearAll() {
    document.getElementById("number1").value = "";
    document.getElementById("number2").value = "";
    document.getElementById("submition").innerText = "";
}


function goodmorning(name, newfuc) {
    alert("Good morning " + name);
    newfuc();
}


function goodnight(nf) {
    alert("Good Evening");
    nf();
}


goodmorning("Mujtaba", goodnight(aikor))

function aikor(){
    alert("Callback after callback")
}

