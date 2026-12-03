// 2) ასაკის შემოწმება
function checkAge(age) {
  if (age >= 18) {
    return "You're an adult";
  } else {
    return "You are not an adult";
  }
}

console.log(checkAge(20)); // "You're an adult"
console.log("--------------------------------");

// 3) ტექსტში ასოების რაოდენობის დათვლა
function countCharacters(text) {
  return text.length;
}


console.log(countCharacters("JavaScript")); // 10
console.log("------------------------------------");
// 4) მასივის ელემენტების ჯამი
function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}


console.log(sumArray([1, 2, 3, 4, 5])); // 15
console.log("--------------------------------");

// 5) რიცხვის კვადრატი
function squareNumber(num) {
  return num * num;
}


console.log(squareNumber(7)); // 49

// 6) ფუნქცია Default პარამეტრებით
function calculateMath(base = 2, exponent = 2, multiplier = 1) {
  return (base ** exponent) * multiplier;
}


console.log(calculateMath(2, 3, 4)); // 32
console.log(calculateMath());       // 4