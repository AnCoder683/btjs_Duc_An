const findMaxNumber = function (a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  console.log(max);
};

const bai7 = function () {
  findMaxNumber(3, 5, 2);
};
