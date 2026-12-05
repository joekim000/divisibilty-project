const form = document.querySelector("#number-form");
const dividendInput = document.querySelector("#user-number");
const displayArea = document.querySelector("#display-area");

form.addEventListener("submit", (event) => {
  // 1. Prevent the form from reloading the page
  event.preventDefault();

  // 2. Get the string value and convert it to a real number
  const numericValue = Number(dividendInput.value);

  // 3. Display it safely in the HTML
  displayArea.textContent = numericValue;
});
