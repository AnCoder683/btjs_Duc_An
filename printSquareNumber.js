const printSquareNumber = function (n) {
  let txt = ``;
  for (let i = 2; i <= n; i++) {
    if (i * i <= n) {
      txt += `${i * i} `;
    }
  }
  console.log(txt);
};

const bai5 = function () {
  const n = parseInt(window.prompt("Nhập n: "));
  printSquareNumber(n);
};
