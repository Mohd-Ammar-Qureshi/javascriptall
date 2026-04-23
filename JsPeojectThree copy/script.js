const startBtn = document.querySelector(".start-button");
const stopBtn = document.querySelector(".stop-button");

let intervalId;

function updateClock() {
  const now = new Date();

  let h = String(now.getHours()).padStart(2, '0');
  let m = String(now.getMinutes()).padStart(2, '0');
  let s = String(now.getSeconds()).padStart(2, '0');

  document.getElementById('hr').textContent = h;
  document.getElementById('min').textContent = m;
  document.getElementById('sec').textContent = s;
}

//The setInterval() method, available on the window and worker interface
// repeatedly calls a function or executes a code snippet 
// with a fixed time deley between each call

// START
startBtn.addEventListener('click', function () {
  if (intervalId){
    alert('⚠️ Clock alreadt running')
    return
  }; // already running
  intervalId = setInterval(updateClock, 1000);
  alert('✅ Clock Started!');
});

// STOP
stopBtn.addEventListener('click', function () {
  if (!intervalId) {
    alert('⚠️ Clock already stopped!');
    return;
  }

  clearInterval(intervalId);
  intervalId = null; // reset
  alert('🛑 Clock Stopped!');
});