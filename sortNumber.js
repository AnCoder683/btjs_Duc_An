function sortNumber(a, b, c) {
  if (a > b) {
    a = a - b;
    b = a + b;
    a = b - a;
  }

  if (b > c) {
    b = b - c;
    c = b + c;
    b = c - b;
  }

  if (a > b) {
    a = a - b;
    b = a + b;
    a = b - a;
  }

  console.log(a, b, c);
}

const bai3 = function () {
  sortNumber(3, 2, 1);
};
