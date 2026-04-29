const printChristmasTree = function (n = 5, character = "*") {
  if (
    !Number.isInteger(n) ||
    n <= 0 ||
    n >= 100 ||
    character.length !== 1 ||
    typeof character !== "string"
  ) {
    console.log(`n phải nhỏ hơn 100 và character phải là một ký tự`);
    return;
  }
  for (let i = 0; i < n; i++) {
    let row = "";
    row += " ".repeat(n - i - 1);
    row += character.repeat(2 * i + 1);
    console.log(row);
  }
  console.log(" ".repeat(n - 1) + character);
};

const bai14 = function () {
  printChristmasTree(5, "*");
};
