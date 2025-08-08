let [seconds, minutes, hours] = [0, 0, 0];
let displaytime = document.getElementById('displayTime');
let startPauseBtn = document.getElementById('startPause');
let changeBackground = document.getElementById('changeBackground');

let timer = null;
let isRunning = false;


function stopwatch() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    displaytime.innerHTML = `${h}:${m}:${s}`;
}

function toggleStopwatch() {
    if (!isRunning) {
        timer = setInterval(stopwatch, 1000);
        startPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        changeBackground.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
        isRunning = true;
    } else {
        clearInterval(timer);
        startPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        changeBackground.style.backgroundColor = "maroon";
        isRunning = false;
    }
}

function stopStopwatch() {
    clearInterval(timer);
    [seconds, minutes, hours] = [0, 0, 0];
    displaytime.innerHTML = "00:00:00";
    startPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    changeBackground.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    isRunning = false;
}
function resetStopwatch() {
    clearInterval(timer);
    [seconds, minutes, hours] = [0, 0, 0];
    displaytime.innerHTML = "00:00:00";

    timer = setInterval(stopwatch, 1000);
    startPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    changeBackground.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
   
    isRunning = true;
};