// // function goodmorning(name, newfuc){
// //     alert("goodmoring" + name);
// //     newfuc();
// // }

// // function goodnight(){
// //     alert('goodafternoon');
// // }


// // goodafternoon('mujtaba', goodnight);



// function callback(src,script){
//     var script = document.createElement("script");
//     script.src = src;
// }



// console.log("hello world")

function loadscript(src,callback){
    var data= document.createElement("script");
    data.src=src;
    data.onload = function (){
        console.log("load the error" + src)
        callback(null,src);
    }
    data.onerror = function (){
        console.log("error: script is not found" + src);
       
        
    }
    document.body.appendChild(data)
}
loadscript('https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js',goodmorning)
function goodmorning(error,src){
    alert("goodmorning" + src);
}