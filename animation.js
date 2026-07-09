const kvadrat = document.getElementById("kvadrat");
const circle = document.getElementById("circle");
const kvadrat2 = document.getElementById("kvadrat2");

let r = Math.floor(Math.random()*256);
let g = Math.floor(Math.random()*256);
let b = Math.floor(Math.random()*256);

kvadrat.style.backgroundColor = "rgb("+r+", "+g+", "+b+")";

document.getElementById("right").onclick = function(){
    circle.style.left = "500px";
}

document.getElementById("left").onclick = function(){
    circle.style.left = "0px";
}

document.getElementById("random").onclick = function(){
    let x = Math.floor(Math.random()*501);
    circle.style.left = x + "px";
}

document.getElementById("center").onclick = function(){
    circle.style.left = "250px";
}

document.getElementById("size-big").onclick = function(){
    kvadrat2.style.transform = scale("200, 200");
}

document.getElementById("size-small").onclick = function(){
    circle.style.transform = "scale(0.5)";
}

