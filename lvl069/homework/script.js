// 2) შექმენით მასივი, სადაც შეინახავთ რიცხვებს. თქვენი დავალებაა, რომ filter მეთოდის გამოყენებით ახალ მასივში ჩაამატოთ ის რიცხვები, რომლებიც ლუწია. კომენტარების სახით ახსენით ცვლის თუ არა filter მეთოდი ორიგინალ მასივს და აბრუნებს თუ არა ის მნიშვნელობას.

const nums = [7 ,77, 48, 5, 2948 , 5]

const even = nums.filter(num =>{
    return num % 2 === 0
})

console.log(even)

// 3) შექმენით მასივი სადაც შეინახავთ სახელებს. თქვენი დავალებაა, რომ map მეთოდის გამოყენებით გამოიტანოთ თითოეული სიტყვის პირველი ასო და გადააქციოთ ის დიდ ასოდ. callback ფუნქციის მიერ დაბრუნებული მნიშვნელობა შეინახეთ ახალ მასივში, map ფუნქციის მიერ დაბრუნებული ახალი მასივი კი გამოიტანეთ console - ში.

const names = ["lika", "Nika", "mari", "gio"]
const firstLetter = names.map(letter =>{
    return letter[0]
})
console.log(firstLetter.join("").toUpperCase())


// 4) 5 მომხმარებელის სახელი შეინახეთ usernames სიაში.
// გამოიყენეთ map, იმისთვის რომ თითოეულ სახელს წინ დაუწეროთ "Welcome".
//  განახლებული შედეგი შეინახეთ სიაში სახელწოდებით greet_users.

const usernames = ["Giorgi", "mari", "nika", "saba", "elene"];

const greet_users = usernames.map(welcome =>{
    return "Welcome " + welcome
})
console.log(greet_users)

// 5) შექმენით usernames მასივი. გამოიყენეთ filter, რომ filtered_users სიაში მხოლოდ შეინახოთ სახელები, რომელთა სიმბოლოების რაოდენობაც 5-ს აღემატება.

const usernames1 = ["Giorgi", "mari", "nika", "saba", "elene"];
const filtered_users = usernames1.filter(names =>{
    return names.length > 5
})

console.log(filtered_users)

// 6) map მეთოდის გამოყენებით numbers მასივში არსებული თითო ელემენტი გადაამრავლეთ 2 - ზე, და გამოიტანეთ ახალი მასივი ისეთი მნიშვნელობებით, რომლებმაც მოცემული ოპერაცია გაიარეს.

const numbers = [2,27,374,6,77,829];

const newNums = numbers.map(nums =>{
    return nums*2
})

console.log(newNums)

// 7) findIndex მეთოდის გამოყენებით console - ში დააბრუნეთ ისეთი რიცხვის index - რომელიც მეტია 3 - ზე.

const indexNumber = numbers.findIndex(index =>{
    return index > 3
})

console.log(indexNumber)

// 8) numbers მასივი გაფილტრეთ ისეთი რიცვებისგან, რომლებიც მეტია 5 - ზე, შემდეგ გაატარეთ findIndex მეთოდში და გამოიტანეთ იმ რიცხვის index, რომელიც 3-ის ნამრავლია.

const morethan5 = numbers.filter(nums =>{
    return nums < 5
})

const devide3 = numbers.findIndex(num =>{
    return num % 3 ===0
})

console.log(morethan5)

console.log(devide3)