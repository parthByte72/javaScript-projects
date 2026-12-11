const input = document.getElementById("amount");
const tip1 = document.getElementById("box1")
const tip2 = document.getElementById("box2")
const tip3 = document.getElementById("box3")
const output = document.getElementById("final-tip")
let answer;

tip1.addEventListener("click", () => {
    let amount = input.value;
    answer = (amount*15)/100;
    output.innerText = answer;
})

tip2.addEventListener("click", () => {
    let amount = input.value;
    answer = (amount*30)/100;
    output.innerText = answer;
})

tip3.addEventListener("click", () => {
    let amount = input.value;
    answer = (amount*45)/100;
    output.innerText = answer;
})