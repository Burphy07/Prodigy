let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

const display =
document.getElementById("display");

const milliDisplay =
document.getElementById("milli");

const lapList =
document.getElementById("lapList");

// START

document.getElementById("start")
.addEventListener("click", () => {

  if(timer !== null){
    return;
  }

  timer = setInterval(runStopwatch,10);

});

// PAUSE

document.getElementById("pause")
.addEventListener("click", () => {

  clearInterval(timer);

  timer = null;

});

// RESET

document.getElementById("reset")
.addEventListener("click", () => {

  clearInterval(timer);

  timer = null;

  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;

  updateDisplay();

  lapList.innerHTML = "";

});

// LAP

document.getElementById("lap")
.addEventListener("click", () => {

  if(
    hours === 0 &&
    minutes === 0 &&
    seconds === 0 &&
    milliseconds === 0
  ){
    return;
  }

  const lapItem =
  document.createElement("li");

  lapItem.innerHTML =

  `
  ${format(hours)} :
  ${format(minutes)} :
  ${format(seconds)}
  .
  ${formatMilli(milliseconds)}
  `;

  lapList.prepend(lapItem);

});

// STOPWATCH FUNCTION

function runStopwatch(){

  milliseconds += 10;

  if(milliseconds >= 1000){

    milliseconds = 0;

    seconds++;

  }

  if(seconds >= 60){

    seconds = 0;

    minutes++;

  }

  if(minutes >= 60){

    minutes = 0;

    hours++;

  }

  updateDisplay();

}

// UPDATE DISPLAY

function updateDisplay(){

  display.innerHTML =

  `${format(hours)}:
   ${format(minutes)}:
   ${format(seconds)}`;

  milliDisplay.innerHTML =

  formatMilli(milliseconds);

}

// FORMAT TIME

function format(time){

  return time < 10 ?
  `0${time}` :
  time;

}

// FORMAT MILLISECONDS

function formatMilli(ms){

  return ms < 100 ?
  `0${ms}`.slice(-3) :
  ms;

}

updateDisplay();