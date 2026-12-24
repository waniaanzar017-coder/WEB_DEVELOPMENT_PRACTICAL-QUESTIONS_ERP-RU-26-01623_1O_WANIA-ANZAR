const sum = (x, y) => x + y;
const difference = (x, y) => x - y;
const product = (x, y) => x * y;
const quotient = (x, y) => (y === 0 ? "Can't divide by 0" : x / y);

const operations = { sum, difference, product, quotient };
const display = document.querySelector("#display");

document.querySelectorAll("#keys button").forEach((key) => {
  key.addEventListener("click", () => {
    const x = document.querySelector("#x").value;
    const y = document.querySelector("#y").value;

    if (x === "" || y === "") {
      display.textContent = "Enter 2 numbers";
    } else {
      const answer = operations[key.dataset.op](parseFloat(x), parseFloat(y));
      display.textContent = typeof answer === "number" ? +answer.toFixed(8) : answer;
    }
  });
});
