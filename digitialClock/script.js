function updateClock() {
    const hour = document.getElementById("hour")
    const minute = document.getElementById("minute")
    const second = document.getElementById("second")
    
    const time = new Date();
    
    hour.textContent = time.getHours().toLocaleString();
    minute.textContent = time.getMinutes().toLocaleString();
    second.textContent = time.getSeconds().toLocaleString();

}

updateClock();

setInterval(updateClock, 1000);