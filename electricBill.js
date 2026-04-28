const electricBill = function (electric) {
  if (typeof electric !== "number" || electric < 0) {
    console.log("Số điện không hợp lệ");
    return;
  }
  let bill = 0;
  if (electric <= 50) {
    bill = electric * 1500;
  } else if (electric <= 100) {
    bill = 50 * 1500 + (electric - 50) * 2000;
  } else if (electric <= 200) {
    bill = 50 * 1500 + 50 * 2000 + (electric - 100) * 3000;
  } else if (electric <= 350) {
    bill = 50 * 1500 + 50 * 2000 + 100 * 2500 + (electric - 200) * 4000;
  } else {
    bill =
      50 * 1500 + 50 * 2000 + 100 * 2000 + 150 * 2500 + (electric - 350) * 5000;
  }
  console.log(`Số tiền cần trả: ${bill}đ`);
};

const bai10 = function () {
  // Output:
  electricBill(30); // Output: Số tiền cần trả: 45000đ
  electricBill(75); // Output: Số tiền cần trả: 125000đ
  electricBill(-10); // Output: Số điện không hợp lệ
  electricBill("abc"); // Output: Số điện không hợp lệ
};
