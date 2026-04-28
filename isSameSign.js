const isSameSign = function (a, b) {
  if(a * b > 0){
    return true;
  }
  return false;
};
console.log(isSameSign(10, 20)); // true
console.log(isSameSign(-10, -20)); // true
console.log(isSameSign(10, -20)); // false