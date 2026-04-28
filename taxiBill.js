const taxiBill = function (km) {
  let bill = 10000;
  if (typeof km !== "number" || km <= 0) {
    console.log("Số km không hợp lệ");
    return;
  } else if (km > 1 && km <= 30) {
    bill += (km - 1) * 8000;
  } else if (km > 30) {
    bill += 29 * 8000 + (km - 30) * 7000;
  }
  console.log(`Số tiền cần trả: ${bill}đ`);
};

const bai9 = function () {
  taxiBill(0.1); // Output: Số tiền cần trả: 10000đ
  taxiBill(1); // Output: Số tiền cần trả: 10000đ
  taxiBill(10); // Output: Số tiền cần trả: 82000đ
  taxiBill(-5); // Output: Số km không hợp lệ
  taxiBill("abc"); // Output: Số km không hợp lệ
};
