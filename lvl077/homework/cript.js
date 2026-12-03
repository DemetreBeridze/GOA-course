// 2) დაწერეთ ფუნქცია isEven(num), რომელიც იღებს ერთ რიცხვს და აბრუნებს true-ს, თუ რიცხვი ლუწია, ხოლო false-ს, თუ კენტია.

console.log("-------- 2 ---------------")

function isEven(num){
    if (num % 2 === 0 ) {
        return true
    }
    else {
        return false
    }
}

console.log(isEven(11))
console.log(isEven(10))

// 3) დაწერეთ ფუნქცია findMax(a, b), რომელიც იღებს ორ რიცხვს და აბრუნებს მათ შორის უფრო დიდს. (თუ ტოლია, დააბრუნეთ რომელიმე).


function findMax(a, b){
    if (a < b) {
        return b
    }
    else {
        return a
    }
}

console.log(findMax(2,31))
console.log(findMax(22,11))

// 4) დაწერეთ ფუნქცია reverseString(str), რომელიც იღებს ტექსტს (სტრიქონს) და აბრუნებს მას შებრუნებული სახით.

function reverseString(str){
    let reversed = ""

    for  (i = str.length - 1; i >= 0; i--){
        reversed += str[i]

    }
    return reversed
}

console.log(reverseString("CAR"))

// 5) დაწერეთ ფუნქცია countVowels(str), რომელიც იღებს ტექსტს და აბრუნებს მასში ხმოვნების რაოდენობას. (case insensitive).

// function countVowels(str) {
//     let count = 0;
//     let wovels = ["a", "e", "i", "o", "u"];

//     if ( wovels in str) {
//         return count += 1
//     }
// }

// console.log(countVowels("aaaaa"))


// 6) დაწერეთ ფუნქცია getEvenNumbers(arr), რომელიც იღებს რიცხვების მასივს და აბრუნებს ახალ მასივს, სადაც მხოლოდ ლუწი რიცხვები დარჩება.

function getEvenNumbers(arr) {
  return arr.filter((num) => {
    return num % 2 === 0;
  });
}

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); 
console.log(getEvenNumbers([7, 11, 13]));      


// 7) დაწერეთ ფუნქცია factorial(n), რომელიც ითვლის მოცემული რიცხვის ფაქტორიალს (n!).
// 5! = 1 x 2 x 3 x 4 x 5 = 120
// factorial(5) --> 120

function factorial(n) {
  if (n === 0 || n === 1) return 1;

  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120

// 8) დაწერეთ ფუნქცია isPalindrome(str), რომელიც იღებს სტრინგს და აბრუნებს true-ს, თუ იგი პალინდრომია, false-ს სხვა შემთხვევაში.

function isPalindrome(str) {
  const normalized = str.toLowerCase();
  const reversed = normalized.split("").reverse().join("");
  return normalized === reversed;
}

console.log(isPalindrome("level")); // true
console.log(isPalindrome("Level")); // true
console.log(isPalindrome("hello")); // false


// 9) დაწერეთ ფუნქცია findLongestWord(sentence), რომელიც იღებს წინადადებას და აბრუნებს მასში ყველაზე გრძელ სიტყვას.

// 10) დაწერეთ ფუნქცია getUniqueValues(arr), რომელიც იღებს მასივს და აბრუნებს ახალ მასივს მხოლოდ უნიკალური ელემენტებით

function getUniqueValues(arr) {
  return arr.filter((item, index) => {
    return arr.indexOf(item) === index;
  });
}



console.log(getUniqueValues([10, 20, 10, 30, 20])); // [10, 20, 30]

// 11) დაწერეთ ფუნქცია capitalizeWords(sentence), რომელიც იღებს წინადადებას და ყოველი სიტყვის პირველ ასოს გადააკეთებს დიდ ასოდ. 

// 12) დაწერეთ ფუნქცია areAnagrams(str1, str2), რომელიც ამოწმებს, არის თუ არა ორი სტრინგი ერთმანეთის ანაგრამა (ანუ შედგება თუ არა ზუსტად იგივე სიმბოლოებისგან განსხვავებული თანმიმდევრობით).
// მაგ. areAnagrams("listen", "silent") -> true.

function areAnagrams(str1, str2){
  const cleanStr1 = str1.toLowerCase()
  const cleanStr2 = str1.toLowerCase()

  if (cleanStr1.length !== cleanStr2.length) {
    return false
  }

  const sortedStr1 = cleanStr1.split(" ").sort().join();
  const sortedStr2 = cleanStr1.split(" ").sort().join();


  if (sortedStr1 === sortedStr2) {
    return true
  }
}

console.log(areAnagrams("silent", "listen"))