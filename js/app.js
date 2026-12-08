const card = document.querySelector(".premium-card");
const slider = card.querySelector(".day-slider");
const sun = card.querySelector(".premium-sun");
const fill = card.querySelector(".progress-fill");
const copy = card.querySelector(".progress-copy");
const period = card.querySelector(".period");

function updateProgress(value) {
  const progress = Number(value);
  sun.style.left = `${progress}%`;
  fill.style.width = `${progress}%`;
  copy.textContent = `Day Progress · ${progress}%`;
  period.textContent = progress < 33 ? "Morning" : progress < 68 ? "Midday" : "Evening";
  slider.setAttribute("aria-valuetext", `${progress}% of daylight elapsed`);
}

slider.addEventListener("input", event => updateProgress(event.target.value));
updateProgress(slider.value);
