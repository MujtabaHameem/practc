
    // console.log("Hello I am from Console");
// alert("Hello I am Alert Box");
// document.write("Hello I am from Document Write");
// document.getElementById("dynamic").innerHTML = "Hello I am Dynamic Text";
// document.getElementById("dynamic").style.color = "green";
// document.getElementById("dynamic").style.fontSize = "40px";


// var
// let 
// const


// var name = "Hello I am from Variable 1";
// name = "Hello my value got Change"
// var name = "Hello I am from Variable 2";
// var name = "Hello I am from Variable 3";
// console.log(name);


// let number = 10;
// let number = 20; //This will give error
// number = 30;
// console.log(number);


// const admin = "Mateen";
// const admin = "Abdul Mateen";
// admin = "Abdul Mateen"; //This will give error
// console.log(admin);

// let khalicontainer = null;
// console.log(khalicontainer);


/*

Data Types in JavaScript
    1. Primitive Data Types
        a. String
        b. Number
        c. Boolean
        d. Null
        e. Undefined
        f. Symbol
        g. BigInt
    2. Non-Primitive Data Types
        a. Object
            i. Array
            ii. Object Literals
            iii. Functions
            iv. Date

*/

let hello = "Hi i am string and i have a number 122 which is also a data type string";
console.log('The Type of Hello variable is ' + typeof hello + ' and the value is: ' + hello);

let hello2 = 122;
console.log(typeof hello2);

let hello3 = true;
let hello4 = false;
console.log(typeof hello3);
console.log(typeof hello4);

let hello5 = null;
console.log(typeof hello5);

let hello6; 
console.log(typeof hello6);

let hello7 = Symbol("I am a symbol");
let hello9 = Symbol("I am a symbol");
console.log(typeof hello7);
console.log(hello7);
console.log(hello9);

let bigNum = 123456789012345678901n;
console.log(typeof bigNum);
// console.log(bigNum);

let arr = [1, 2, 3, 4, 5, "Mateen", true, null, undefined, 67, 78n, Symbol("I am a symbol in array")];
console.log(typeof arr);
console.log(arr.length);
console.log(arr);
console.log(arr[5]);
console.log(arr[10]);
console.log(arr[0]);

let person1 = ["Mujtaba", 17, "mujtaba@gmail.com", 923313958720];
console.log(person1[0]);

let info = {
    name: "Mateen",
    age: 17,
    email: "mateen@gmail.com",
    phone: 923313958720,
}
console.log(info.email);
