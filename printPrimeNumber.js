const printPrimeNumber = function (n) {
  let txt = ``;
  for (let i = 2; i <= n; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      txt += `${i} `;
    }
  }
  console.log(txt);
};

const bai6 = function () {
  const n = parseInt(window.prompt("Nhập n: "));
  printPrimeNumber(n);
};
