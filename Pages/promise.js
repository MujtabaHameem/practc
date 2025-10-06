// let p1 = 20;
// let p2 = 30;
// let p3 = 40;

// let p1 = new Promise((resolve, reject) => setTimeout(reject, 100, "p1 fail"));
// let p2 = new Promise((resolve, reject) => setTimeout(resolve, 200, "p2 success"));
// let p3 = new Promise((resolve, reject) => setTimeout(resolve, 300, "p3 success"));

// Promise.any([p1, p2, p3])
//   .then(result => console.log("First fulfilled:", result))
//   .catch(error => console.log("All failed:", error));



let p1 = new Promise ((resolve,  reject) => setTimeout(resolve, 100, "P1 Success"));
let p2 = new Promise ((resolve,  reject) => setTimeout(reject, 200, "P2 failed"));
let p3 = new Promise ((resolve,  reject) => setTimeout(reject, 300, "P3 failed"));

Promise.any([p1,p2,p3])
 .then(result => console.log("first fulfilled:", result))
 .catch(error => console.log("all failed:", error));