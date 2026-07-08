
// function helper ----------------------------------------
function updateTimer(){
    timer_min.textContent = String(min_remain).padStart(2, "0");
    timer_sec.textContent = String(secs_remain).padStart(2, "0");
}

function updateMessageNColor(color=0){
    switch (color) {
        case 1:
            span_msg.textContent = "Running Pomodoro."
            span_msg.style.color = "rgb(11, 102, 35)";
            main_body.style.background = "rgba(11, 102, 35, 0.4)";
            break;
    
        case 2:
            span_msg.textContent = "Pomodoro Paused."
            span_msg.style.color = "rgb(208, 3, 3)"
            main_body.style.background = "rgba(208, 3, 3, 0.4)";
            break;
        
        case 3:
            span_msg.textContent = "Break Time! Good job! :)";
            span_msg.style.color = "rgb(255, 195, 11)"
            main_body.style.background = "rgba(255, 195, 11, 0.4)";
            break;

        default:
            span_msg.textContent = "Waiting for Start."
            span_msg.style.color = "rgb(255, 195, 11)"
            main_body.style.background = "rgba(238, 238, 238, 0.4)";
            break;
    }
}


// functions handlers ------------------------------------
function startClock(){
    btn_control.textContent = "Pause";
    btn_reset.removeAttribute("disabled");
    if (break_time !== true){
        updateMessageNColor(1);
    } else{
        updateMessageNColor(3);
    }
    is_running = true;
}

function stopClock(){
    btn_control.textContent = "Start";
    updateMessageNColor(2);
    is_running = false;
}

function handleClock(){
    if (is_running === false){
        startClock();
    }else{
        stopClock();
    }
}


function applyChanges(){
    timer = inp_min.value
    min_remain = timer
    secs_remain = 0
    updateTimer();
    updateMessageNColor(0);
    switchControls();
}

function reset(){
    btn_control.textContent = "Start";
    if (span_msg.textContent === "Waiting for Start."){
        timer = 30;
        btn_reset.setAttribute("disabled", true);
    }
    min_remain = timer;
    secs_remain = 0;
    is_running = false;
    break_time = false;
    updateTimer();
    updateMessageNColor(0);
}


function clocksTick() {
    if (!is_running) return;

    if (min_remain === 0 && secs_remain === 0) {
        break_time = !break_time;
        if (break_time === true){
            min_remain = 5;
            secs_remain = 0;
            is_running = true;
            updateTimer();
            updateMessageNColor(3);
            return;
        }

        else{
            reset();
            return;
        }
    }

    if (secs_remain === 0) {
        min_remain--;
        secs_remain = 59;
    } else {
        secs_remain--;
    }

    updateTimer();
}

// change time
function switchControls(){
    change_body.toggleAttribute("hidden");
    controls_body.toggleAttribute("hidden");
    if (is_running === true){
        stopClock();
    }
    inp_min.value = String(min_remain).padStart(2, "0");
}


// main code
// DOM elements ---------------------------------------------
const btn_control = document.getElementById("btn-control");
const btn_reset = document.getElementById("btn-reset");
const btn_change = document.getElementById("btn-change");
const btn_apply = document.getElementById("btn-apply");
const btn_cancel = document.getElementById("btn-cancel");
const timer_min = document.getElementById("timer-minutes");
const timer_sec = document.getElementById("timer-seconds");
const span_msg = document.getElementById("status-msg");
const main_body = document.getElementById("main-body");
const change_body = document.getElementById("change-body");
const controls_body = document.getElementById("controls-body");
const inp_min = document.getElementById("inp-minutes");

// state -----------------------------------------------------
let is_running = false;
let break_time = false;
let timer = 30;
let min_remain = timer;
let secs_remain = 0;

// start code
btn_reset.setAttribute("disabled", true);
reset();
updateTimer();

btn_control.addEventListener("click", handleClock);
btn_reset.addEventListener("click", reset);
btn_change.addEventListener("click", switchControls);
btn_cancel.addEventListener("click", switchControls);
btn_apply.addEventListener("click", applyChanges)

setInterval(clocksTick, 1000);
