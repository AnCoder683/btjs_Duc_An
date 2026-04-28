const isTriangle = function (a, b, c) {
  return a + b > c && a + c > b && b + c > a;
};

const bai4 = function () {
  console.log(isTriangle(3, 4, 5));
  console.log(isTriangle(3, 4, 7)); // false
};
