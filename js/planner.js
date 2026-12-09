document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("#evening-planner");
  if (!section) return;

  const form = section.querySelector("#planner-form");
  const roundsInput = section.querySelector("#planner-rounds");
  const formatInput = section.querySelector("#planner-format");
  const briefingInput = section.querySelector("#planner-briefing");
  const roundsError = section.querySelector("#planner-rounds-error");
  const formatError = section.querySelector("#planner-format-error");
  const result = section.querySelector("#planner-result");
  if (!form || !roundsInput || !formatInput || !briefingInput ||
      !roundsError || !formatError || !result) return;

  const durations = { short: 20, medium: 40, long: 60 };

  function showError(field, error, message) {
    error.textContent = message;
    error.hidden = !message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    field.classList.toggle("border-red-700", Boolean(message));
  }

  function update(focusError = false) {
    const rawRounds = roundsInput.value.trim();
    const rounds = Number(rawRounds);
    const format = formatInput.value;
    const validFormat = Object.prototype.hasOwnProperty.call(durations, format);
    let message = "";

    if (roundsInput.validity.badInput) {
      message = "Введіть ціле число від 1 до 10.";
    } else if (rawRounds === "") {
      message = "Вкажіть кількість раундів.";
    } else if (!/^\d+$/.test(rawRounds) || !Number.isInteger(rounds) || rounds < 1 || rounds > 10) {
      message = "Введіть ціле число від 1 до 10.";
    }

    showError(roundsInput, roundsError, message);
    showError(formatInput, formatError, validFormat ? "" : "Оберіть тривалість зі списку.");

    if (message || !validFormat) {
      result.textContent = "Розрахунок недоступний. Перевірте поля.";
      if (focusError) (message ? roundsInput : formatInput).focus();
      return;
    }

    const playMinutes = rounds * durations[format];
    const breakMinutes = (rounds - 1) * 5;
    const briefingMinutes = briefingInput.checked ? 15 : 0;
    const total = playMinutes + breakMinutes + briefingMinutes;
    result.textContent = `Разом: ${total} хв (гра: ${playMinutes} хв, перерви: ${breakMinutes} хв, правила: ${briefingMinutes} хв).`;
  }

  roundsInput.addEventListener("input", () => update());
  formatInput.addEventListener("change", () => update());
  briefingInput.addEventListener("change", () => update());
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    update(true);
  });
  update();
});
