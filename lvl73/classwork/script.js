// 1) კომენტარის სახით ახსენით რა არის accumulator და currentValue. მოიყვანეთ მაგალითი.

// accumulator - sawyisi mnishvneloba, is yovel iteraciaze inaxavs axal migebul shedegs;

// currentValue - masivs mihyveba , misi titoeuli elementit zemoqmedebs migebul elemntze romlielic accumulatorshi inaxeba


const nums2 = [3, 2, 3, 4, 5];

const num3  = nums2.reduce((acc, curVal) =>{
    return acc + curVal;
});

console.log(num3)
// 2) შექმენით რიცხვების მასივი. (მინიმუმ 5 ელემენტისგან შემდგარი).
// გამოიყენეთ reduce, რომ გაიგოთ ყველა რიცხვის ერთმანეთის ხარისხში აყვანით რა პასუხი დაბრუნდება.

const nums = [3, 2, 3, 4, 5];

const num1  = nums.reduce((acc, curVal) =>{
    return acc ** curVal
})

console.log(num1)

// 3) შექმენით რიცხვების მასივი (მინიმუმ 5 ელემენტისგან შემდგარი)
// გამოიყენეთ reduce, რომ გაიგოთ ამ რიცხევის სხვაობა.

const nums4 = [1, 2, 3, 4, 5];

const num4 = nums4.reduce((acc, curVal) =>{
    return acc - curVal
})

console.log(num4)