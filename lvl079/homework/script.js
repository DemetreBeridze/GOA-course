// 3) დაწერეთ ფუნქცია removeDuplicates(arr), რომელიც მიიღებს მასივს
//    და დააბრუნებს ახალ მასივს განმეორებითი ელემენტების გარეშე.
const hasItem = (list, target) => {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) {
      return true;
    }
  }
  return false;
};

const removeDuplicates = (arr) => {
  const uniqueArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (!hasItem(uniqueArr, arr[i])) {
      uniqueArr.push(arr[i]);
    }
  }
  return uniqueArr;
};

// 4) დაწერეთ ფუნქცია capitalizeWord(word), რომელიც მიიღებს სიტყვას (მაგ: "javascript")
//    და დააბრუნებს მას დიდი საწყისი ასოთი ("Javascript").
function capitalizeWord(word) {
  if (!word) {
    return "";
  }
  return word[0].toUpperCase() + word.slice(1);
}

// 5) დაწერეთ ფუნქცია countWords(sentence), რომელიც მიიღებს წინადადებას
//    და დააბრუნებს მასში სიტყვების რაოდენობას. გაითვალისწინეთ ზედმეტი
//    სფეისები თავში, ბოლოში ან სიტყვებს შორის (მაგ: "  გამარჯობა   სამყარო  " -> 2).

const countWords = (sentence) => {
  const words = sentence.trim().split(" ").filter((word) => word !== "");
  return words.length;
};

console.log(countWords(" hello     world "));

// 6) დაწერეთ ფუნქცია chunkArray(arr, size), რომელიც დაყოფს მასივს size ზომის
//    ქვემასივებად და დააბრუნებს ახალ მასივს
//    (მაგ: chunkArray([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]).
function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

// 7) დაწერეთ ფუნქცია range(start, end, step = 1), რომელიც დააბრუნებს
//    რიცხვების მასივს start-დან end-მდე. (მაგ: range(1, 5, 2) -> [1, 3, 5]).
function range(start, end, step = 1) {
  const numbers = [];
  if (step > 0) {
    for (let i = start; i <= end; i += step) {
      numbers.push(i);
    }
  } else if (step < 0) {
    for (let i = start; i >= end; i += step) {
      numbers.push(i);
    }
  }
  return numbers;
}

// 8) დაწერეთ ფუნქცია flattenArray(nestedArr), რომელიც ჩაშენებულ მასივებს
//    გააერთიანებს ერთ მასივში (მაგ: [1, [2, [3, 4]], 5] -> [1, 2, 3, 4, 5]).


// 
console.log("3) removeDuplicates:", removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]
console.log("4) capitalizeWord:", capitalizeWord("javascript")); // "Javascript"
console.log("5) countWords:", countWords("  გამარჯობა   სამყარო  ")); // 2
console.log("6) chunkArray:", chunkArray([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
console.log("7) range:", range(1, 5, 2)); // [1, 3, 5]
console.log("7) range (default step):", range(1, 4)); // [1, 2, 3, 4]
console.log("8) flattenArray:", flattenArray([1, [2, [3, 4]], 5])); // [1, 2, 3, 4, 5]