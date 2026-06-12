const main = document.getElementById("main");
const btn = document.getElementById("btn")
const arrow = document.getElementById("arrow");

let dooropen = false

const participant = [];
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

    newbirth = new Date(birth.value).getFullYear();
    const age = 2026 - newbirth

    const participants = {
        Last:last.value,
        First:first.value,
        Middle:middle.value,
        Birth:birth.value,
        Age:age
    };

    participant.push(participants)

    console.log(participants)
    const myli = document.createElement("li");
    
    myli.textContent = `${participants.Last} ${participants.First} ${participants.Middle} ${participants.Birth} ${participants.Age}`;
    myli.style.cursor = "pointer";
    myli.style.listStyle = "none";

    myli.addEventListener("click",()=>{
        document.querySelectorAll("#boxbox li").forEach(li =>{
            li.classList.remove("selected");
        });

        selectedItem = myli;

        myli.classList.add("selected");

        last.value = participants.Last;
        first.value = participants.First;
        middle.value = participants.Middle;
        birth.value = participants.Birth;

    });

    last.value = "  ";
    first.value = "  ";
    middle.value = "  ";
    birth.value = "  ";

    last.focus()
    prof.append(myli);
}
function deletes(){
    if(selectedItem){
        selectedItem.remove();
    }
}
function updates(){

    if(!selectedItem){
        alert("Please select first to update data");
        return;
    }

    const ages = 2026 - new Date(birth.value).getFullYear();

    selectedItem.textContent = `${last.value} ${first.value} ${middle.value} ${birth.value} ${ages}`;

    alert("Updated Successfully");

    selectedItem.classList.remove("selected");
    selectedItem = null;

    last.value = "  ";
    first.value = "  ";
    middle.value = "  ";
    birth.value = "  ";

    last.focus();

    
}
