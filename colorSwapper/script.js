const heading1 = document.getElementById("box1")
const heading2 = document.getElementById("box2")
const heading3 = document.getElementById("box3")


heading1.addEventListener("click", () => {
    document.body.style.backgroundColor = "blue";
})


heading2.addEventListener("click", () => {
    document.body.style.backgroundColor = "green";
})

heading3.addEventListener("input", (event) => {
    document.body.style.backgroundColor = event.target.value;
})