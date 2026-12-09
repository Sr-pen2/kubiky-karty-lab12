  const menuToggle = document.getElementById("tw-menu-toggle");
  const mobileMenu = document.getElementById("tw-mobile-menu");

  menuToggle.addEventListener("click", () => {
    const isExpanded =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", !isExpanded);

    menuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Відкрити меню" : "Закрити меню"
    );

    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("flex");
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Відкрити меню");
    });
  });

const recommendations = {
  discussion: "Спробуйте «Бункер», якщо любите дискусії та аргументацію.",
  creative: "Спробуйте Dixit, щоб пограти в асоціації з ілюстрованими картками.",
  cooperative: "Шукайте кооперативну гру, у якій уся команда має спільну мету."
};
const mood = document.getElementById("game-mood");
const result = document.getElementById("quiz-result");

document.getElementById("game-quiz").addEventListener("submit", event => {
  event.preventDefault();
  result.textContent = recommendations[mood.value];
});
mood.addEventListener("change", () => {
  result.textContent = "";
});

const weather = document.getElementById("weather-status");
const forecastUrl = "https://api.open-meteo.com/v1/forecast?latitude=49.84&longitude=24.03&current=temperature_2m,wind_speed_10m";

async function loadWeather() {
  try {
    const response = await fetch(forecastUrl, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Weather unavailable");
    const { current } = await response.json();
    if (!Number.isFinite(current?.temperature_2m) || !Number.isFinite(current?.wind_speed_10m)) {
      throw new Error("Invalid weather data");
    }
    const format = new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 1 });
    weather.textContent = "Температура " + format.format(current.temperature_2m)
      + " °C, вітер " + format.format(current.wind_speed_10m) + " км/год.";
  } catch {
    weather.textContent = "Прогноз тимчасово недоступний.";
  }
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadWeather();
  }, { rootMargin: "200px" });
  observer.observe(weather);
} else {
  loadWeather();
}

// Завантажуємо сторонні iframe тільки після вибору користувача.
document.querySelectorAll("[data-embed]").forEach(button => {
  const frame = document.getElementById(button.dataset.embed);
  if (!frame || !frame.dataset.src) return;
  button.hidden = false;
  button.addEventListener("click", () => {
    frame.loading = "eager";
    frame.src = frame.dataset.src;
    frame.hidden = false;
    frame.focus();
    button.hidden = true;
  }, { once: true });
});
