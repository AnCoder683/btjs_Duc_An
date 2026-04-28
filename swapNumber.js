const swapNumber = function (a, b) {
  a = a - b;
  b = a + b;
  a = b - a;
  console.log("a: " + a);
  console.log("b: " + b);
};

const bai2 = function () {
  swapNumber(3, 5);
};
