const main = document.getElementById("main");
const btn = document.getElementById("btn")
const arrow = document.getElementById("arrow");

let dooropen = false

function pull(){
    if(dooropen === false){
        main.style.transform = "translateX(0)";
        btn.style.transform = "translateX(270px)";
        arrow.style.transform = "rotate(360deg)";
        dooropen = true
    }
    else{
        main.style.transform = "translateX(-270px)";
        btn.style.transform = "translateX(0)";
        arrow.style.transform = "rotate(180deg)";
        dooropen = false
    }
}

const last = document.getElementById("Last");
const first = document.getElementById("First");
const middle = document.getElementById("Mid");
const birth = document.getElementById("Birth");
const prof = document.getElementById("intro")

function create(){
    console.log(last.value,first.value,middle.value,birth.value)
    const myli = document.createElement("p");
    myli.textContent = last.value + " " + first.value + " " + middle.value + " " + birth.value
    prof.appendChild(myli)
}
