const main = document.getElementById("main");
const btn = document.getElementById("btn")
const arrow = document.getElementById("arrow");

let dooropen = false

const participants = [];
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
const prof = document.getElementById("boxbox")
const li1 = document.getElementById("part1")
let selectedItem = null;
function create(){
    if(!last.value || !first.value || !middle.value){
        alert("Fill all the inputs")
        return
    }
    const myli = document.createElement("li");
    newlast = last.value
    newbirth = new Date(birth.value).getFullYear();
    age = 2026 - newbirth
    myli.textContent = `${last.value} ${first.value} ${middle.value} ${birth.value} ${age}`
    myli.addEventListener("click", () => {
        document.querySelector("#boxbox li").forEach(li =>{
            li.style.backgroundColor = "white"
        });

        selectedItem = myli;
    });

    prof.append(myli);
}
