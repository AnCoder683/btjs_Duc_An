const calcBMI = function (weight, height) {
  const bmiNumber = weight / (height * height);
  if (bmiNumber < 18.5) {
    console.log(`BMI = ${bmiNumber.toFixed(2)}, Thiếu cân`);
  } else if (bmiNumber < 23) {
    console.log(`BMI = ${bmiNumber.toFixed(2)}, Bình thường`);
  } else if (bmiNumber < 25) {
    console.log(`BMI = ${bmiNumber.toFixed(2)}, Thừa cân`);
  } else {
    console.log(`BMI = ${bmiNumber.toFixed(2)}, Béo phì`);
  }
};

const bai1 = function () {
  const weight = window.prompt("Nhập cân nặng của bạn (kg):");
  const height = window.prompt("Nhập chiều cao của bạn (m):");
  calcBMI(weight, height);
};

