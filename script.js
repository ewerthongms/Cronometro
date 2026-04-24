const startbutton = document.getElementById("start")
const stopbutton = document.getElementById("stop")
const resetbutton = document.getElementById("reset")


let seconds = 0
let minutes = 0
let hours = 0

let display = document.getElementById("display")
let cron = null

function formatTime(value) {
    return value < 10 ? "0" + value : value
}

function updateDisplay() {
    display.innerHTML = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`
}



function startcron() {
     
    if(cron != null) return

    cron = setInterval( function()  {
        seconds++

        if (seconds == 60) {
            minutes++
            seconds = 0
        }
        if (minutes == 60) {
            hours++
            minutes = 0
        }
        updateDisplay()
    }, 1000);

}

function stopcron(){
    clearInterval(cron)
    cron = null
}

function resetcron(){
    stopcron()
    seconds = 0
    minutes = 0
    hours = 0
    updateDisplay()

}


startbutton.addEventListener("click", startcron)
stopbutton.addEventListener("click", stopcron)
resetbutton.addEventListener("click",resetcron)