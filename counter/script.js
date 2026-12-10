const add = document.getElementById("add");
const minus = document.getElementById("minus")
const counter = document.getElementById("counter");

let number = 0; 

function updateDisplay() {
  counter.textContent = number; 
}

add.addEventListener("click", () => {
    number++;
    updateDisplay();
})

minus.addEventListener("click", () => {
    number--;
    if(number < 0) {
        alert("Galat Baat");
    }
    else {
        updateDisplay();
    }    
})