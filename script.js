const greetings = [
  { text: "Hello, World!", language: "English" },
  { text: "Bonjour, le monde !", language: "French" },
  { text: "¡Hola, Mundo!", language: "Spanish" },
  { text: "Hallo, Welt!", language: "German" },
  { text: "Ciao, Mondo!", language: "Italian" },
  { text: "こんにちは、世界！", language: "Japanese" },
  { text: "Olá, Mundo!", language: "Portuguese" },
];

let currentIndex = 0;

const greetingEl = document.getElementById("greeting");
const subtitleEl = document.getElementById("subtitle");
const greetBtn = document.getElementById("greet-btn");
const themeBtn = document.getElementById("theme-btn");

greetBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % greetings.length;
  const { text, language } = greetings[currentIndex];
  greetingEl.textContent = text;
  subtitleEl.textContent = `Greeting in ${language}. Click again to see another one!`;
});

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
if (prefersDark) {
  document.documentElement.setAttribute("data-theme", "dark");
}

themeBtn.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
});
