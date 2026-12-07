const tipButton = document.querySelector("#tip-button");
const tipText = document.querySelector("#tip-text");

if (tipButton && tipText) {
  tipText.hidden = true;
  tipButton.hidden = false;

  tipButton.addEventListener("click", () => {
    tipText.hidden = !tipText.hidden;

    if (tipText.hidden) {
      tipButton.textContent = "Show Chef’s Tip";
    } else {
      tipButton.textContent = "Hide Chef’s Tip";
    }

    tipButton.setAttribute("aria-expanded", String(!tipText.hidden));
  });
}

const ingredients = document.querySelector("#ingredients");
const ingredientCount = document.querySelector("#ingredient-count");

if (ingredients && ingredientCount) {
  function updateIngredientCount() {
    const total = ingredients.querySelectorAll('input[type="checkbox"]').length;
    const checked = ingredients.querySelectorAll('input[type="checkbox"]:checked').length;
    let message = `${checked} of ${total} ingredients checked`;

    if (total > 0 && checked === total) {
      message += " — All ingredients ready!";
    }

    ingredientCount.textContent = message;
  }

  ingredients.addEventListener("change", updateIngredientCount);
  window.addEventListener("pageshow", updateIngredientCount);
  updateIngredientCount();
  ingredientCount.hidden = false;
}
