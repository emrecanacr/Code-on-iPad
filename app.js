const greetingEl = document.getElementById("greeting");
const grid = document.getElementById("grid");

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(utter);
}

function render() {
  GREETINGS.forEach((item) => {
    const card = document.createElement("button");
    card.className = "card";
    card.setAttribute("aria-label", `${item.greeting} — ${item.country}`);
    card.innerHTML = `
      <span class="flag">${item.flag}</span>
      <span class="word">${item.greeting}</span>
      <span class="country">${item.country}</span>
      <span class="note">${item.note}</span>
    `;
    card.addEventListener("click", () => speak(item.greeting));
    grid.appendChild(card);
  });
}

function cycleGreeting() {
  const random = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
  greetingEl.textContent = `${random.greeting} ${random.flag}`;
}

render();
cycleGreeting();
setInterval(cycleGreeting, 2500);
