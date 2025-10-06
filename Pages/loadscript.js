function loadscript(src, callback){
    var forth= document.createElement("script");
    forth.src= src;
    forth.onload= function () {
        console.log("load the src:" + src);
        callback(null, src);
    }
    forth.onerror = function(){
        console.log("error: script not found;"+ src);
        callback(new error("src get some error"));
    }
    document.body.appendChild(forth);
}


loadscript("https://www.youtube.com/watch?v=k8bXbFBItgI&list=RDk8bXbFBItgI&start_radio=1",goodmorning);


function goodmorning(error,src){
    alert("goodmorning" + src);
}