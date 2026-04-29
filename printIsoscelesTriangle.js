const printIsoscelesTriangle = function (n = 5, character = "*") {
  for (let i = 0; i < n; i++) {
    let row = ``;
    row += " ".repeat(n - i - 1);
    row += character.repeat(2 * i + 1);
    console.log(`${row}`);
  }
};

const bai13 = function () {
  printIsoscelesTriangle();
};

//     *
//    ***
//   *****
//  *******
// *********
