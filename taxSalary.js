// Input:
function taxSalary(salary) {
  let tax = 0;
  if (typeof salary !== "number" || salary < 0) {
    console.log("Thu nhập không hợp lệ");
    return;
  } else if (salary <= 11_000_000) {
    tax = 0;
  } else if (salary <= 25_000_000) {
    tax = ((salary - 11_000_000) * 5) / 100;
  } else if (salary <= 50_000_000) {
    tax =
      ((salary - 25_000_000) * 10) / 100 +
      ((25_000_000 - 11_000_000) * 5) / 100;
  } else if (salary <= 80_000_000) {
    tax =
      ((salary - 50_000_000) * 20) / 100 +
      ((50_000_000 - 25_000_000) * 10) / 100 +
      ((25_000_000 - 11_000_000) * 5) / 100;
  } else {
    tax =
      ((salary - 80_000_000) * 30) / 100 +
      ((80_000_000 - 50_000_000) * 20) / 100 +
      ((50_000_000 - 25_000_000) * 10) / 100 +
      ((25_000_000 - 11_000_000) * 5) / 100;
  }
  console.log(tax.toLocaleString("vi-VN"));
}

const bai11 = function () {
  // Output:
  taxSalary(10_000_000); // 0
  taxSalary(15_000_000); // 200.000
  taxSalary(30_000_000); // 1.200.000
  taxSalary(60_000_000); // 1.200.000
  taxSalary(100_000_000); // 15.200.000
  taxSalary(-10_000_000); // Thu nhập không hợp lệ
  taxSalary("abc"); // Thu nhập không hợp lệ
};
