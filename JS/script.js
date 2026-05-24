const output = document.getElementById("d4-output");
const keys = document.querySelectorAll(".d4-key");

keys.forEach((key) => {
  key.addEventListener("click", () => {
    const label = key.textContent.trim();
    const special = key.dataset.key;

    if (special === "backspace") {
      output.value = output.value.slice(0, -1);
      return;
    }

    if (special === "space") {
      output.value += " ";
      return;
    }

    output.value += label;
  });
});

// Physical keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();

  const match = [...keys].find((k) => k.textContent.trim() === key);

  if (match) {
    match.click();
    match.classList.add("active");
    setTimeout(() => match.classList.remove("active"), 120);
  }

  if (e.key === "Backspace") {
    document.querySelector('[data-key="backspace"]').click();
  }

  if (e.key === " ") {
    document.querySelector('[data-key="space"]').click();
  }
});
