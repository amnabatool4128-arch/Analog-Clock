const hr = document.getElementById("hour");
const min = document.getElementById("min");
const sec = document.getElementById("sec");

function updateClock() {
  const now = new Date();

  const milliseconds = now.getMilliseconds();
  const seconds = now.getSeconds() + milliseconds / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = now.getHours() + minutes / 60;

  const secDeg = (seconds / 60) * 360;
  const minDeg = (minutes / 60) * 360;
  const hourDeg = (hours / 12) * 360;

  sec.style.transform = `translate(-50%, -100%) rotate(${secDeg}deg)`;
  min.style.transform = `translate(-50%, -100%) rotate(${minDeg}deg)`;
  hr.style.transform = `translate(-50%, -100%) rotate(${hourDeg}deg)`;

  requestAnimationFrame(updateClock);
}

// start smooth animation
requestAnimationFrame(updateClock);
