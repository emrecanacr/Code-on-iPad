const greetings = [
  { country: "United States", flag: "🇺🇸", greeting: "Yo, what's up?", meaning: "Casual American hello, often between friends." },
  { country: "United Kingdom", flag: "🇬🇧", greeting: "Alright, mate?", meaning: "Common British greeting — no answer about your wellbeing actually required." },
  { country: "Scotland", flag: "🏴", greeting: "Awrite, pal?", meaning: "Scottish way of asking \"how's it going?\"" },
  { country: "Ireland", flag: "🇮🇪", greeting: "What's the craic?", meaning: "Irish for \"what's the news/fun going on?\"" },
  { country: "Wales", flag: "🏴", greeting: "Alright, butt?", meaning: "\"Butt\" is Welsh slang for \"mate\" or \"friend\"." },
  { country: "Canada", flag: "🇨🇦", greeting: "Hey, eh?", meaning: "Friendly Canadian hello, tag-question \"eh\" included." },
  { country: "Australia", flag: "🇦🇺", greeting: "G'day, mate!", meaning: "The classic Aussie greeting, short for \"good day\"." },
  { country: "New Zealand", flag: "🇳🇿", greeting: "Kia ora, bro!", meaning: "Kia ora (Māori for \"hello\") is used everywhere in Kiwi English." },
  { country: "South Africa", flag: "🇿🇦", greeting: "Howzit!", meaning: "South African blend of \"how is it going\" used as hello." },
  { country: "Jamaica", flag: "🇯🇲", greeting: "Wah gwaan?", meaning: "Jamaican Patois for \"what's going on?\"" },
  { country: "Trinidad & Tobago", flag: "🇹🇹", greeting: "Wha' goin' on?", meaning: "Trini way of saying hey, what's happening?" },
  { country: "Nigeria", flag: "🇳🇬", greeting: "How far?", meaning: "Nigerian Pidgin greeting meaning \"how are you / what's up?\"" },
  { country: "India", flag: "🇮🇳", greeting: "What's up, yaar?", meaning: "\"Yaar\" means \"friend/buddy\" in Hindi, mixed into Indian English." },
  { country: "Singapore", flag: "🇸🇬", greeting: "Wah lau, how ah?", meaning: "Singlish exclamation + casual \"how's it going?\"" },
  { country: "Philippines", flag: "🇵🇭", greeting: "Kamusta, pare?", meaning: "Filipino English mix — \"pare\" means \"buddy\"." },
  { country: "Barbados", flag: "🇧🇧", greeting: "Wha' happenin'?", meaning: "Bajan greeting asking what's going on." },
];

const grid = document.getElementById("card-grid");
const shuffleBtn = document.getElementById("shuffle-btn");

function renderCards() {
  grid.innerHTML = "";
  greetings.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="flag">${entry.flag}</span>
      <div class="country">${entry.country}</div>
      <div class="greeting">${entry.greeting}</div>
      <div class="meaning">${entry.meaning}</div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
}

function shuffleSpotlight() {
  const pick = greetings[Math.floor(Math.random() * greetings.length)];
  shuffleBtn.textContent = `${pick.flag} ${pick.greeting}`;
  setTimeout(() => {
    shuffleBtn.textContent = "🎲 Surprise Me";
  }, 1800);
}

shuffleBtn.addEventListener("click", shuffleSpotlight);

renderCards();
