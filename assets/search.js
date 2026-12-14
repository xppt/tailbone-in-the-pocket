(() => {
  const form = document.querySelector(".search");
  const input = document.querySelector("#search");
  const clear = document.querySelector("#clear-search");
  const empty = document.querySelector("#no-results");
  const normalize = (text) => text.normalize("NFKC").toLowerCase().replace(/ё/g, "е");
  const items = Array.from(document.querySelectorAll(".item"), (element) => ({
    element,
    text: normalize(element.querySelector(".item-description").textContent),
  }));

  function filter() {
    const query = normalize(input.value).trim();
    const words = query.split(/\s+/).filter(Boolean);
    let visible = 0;

    for (const item of items) {
      const matches = words.every((word) => item.text.includes(word));
      item.element.hidden = !matches;
      if (matches) visible += 1;
    }

    empty.hidden = visible !== 0;
    clear.hidden = input.value.length === 0;
  }

  input.addEventListener("input", filter);
  clear.addEventListener("click", () => {
    input.value = "";
    filter();
    input.focus();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      filter();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    input.blur();
  });

  form.hidden = false;
  filter();
})();
