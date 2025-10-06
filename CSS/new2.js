//for loop
for (let i = 0; i <= 10; i++) {
    console.log(i);
}

//while loop
let i = 0;
while (i <= 5) {
    console.log("The current value of i is:")
    console.log( i);
    i++;
}
//do while loop
let x = 5;
do {
    console.log("The current value of x is:" , x);
    x++;
} while (x <= 10);
//for of loop
let fruits = ["mango", "banana", "grape", "apple", "orange"];
console.log( "These fruits are my favorite fruits:");
for (let item of fruits) {
    console.log(item);
}
// for in loop

let person  = {
    name: "mujtaba",
    age: 18,
    city: "hyderabad",
}

for (let key in person) {
    console.log(key + ":" + person[key]);
}

//
function invitation(relatives, friends) {
    return "You are invited to my birthday party " + relatives + " and " + friends + ".";
}
console.log(invitation("uncle & aunty", "college friends"));
console.log(invitation("cousins", "school friends"));

// function 


function sum(x,y){
    return x * y;
}
console.log(sum(10,30));


// percentage

function percentage(value, total) {
    return (value / total) * 100;
}
console.log(percentage(980 , 1100))
