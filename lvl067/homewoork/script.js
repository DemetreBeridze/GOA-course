// 3) შექმენი ცვლადი sum = 0 და რიცხვი i = 1. do...while ციკლის მეშვეობით დაითვალე 1-დან 5-მდე რიცხვების ჯამი და საბოლოო შედეგი დაბეჭდე კონსოლში.

let sum = 0;
let i = 1;

do{
    sum += i
    i ++
} while(i <= 5)

console.log(sum)
console.log("")

// 4) შექმენი ცვლადი count = 10. do...while ციკლის გამოყენებით დაბეჭდე უკუთვლა 10-დან 1-მდე.

let count = 10;
do{
    console.log(count)
    count --
}while(count >= 1)

console.log("")



// 5) გამოიყენე prompt() მომხმარებლისგან პაროლის მისაღებად (do...while ციკლში). ციკლი უნდა გაგრძელდეს მანამ, სანამ მომხმარებელი არ შეიყვანს სწორ პაროლს (მაგალითად: "secret123"). სწორი პაროლის შეყვანისას დაბეჭდე "წვდომა დაშვებულია!".




// 6) დაწერე for ციკლი, რომელიც ითვლის 1-დან 10-მდე. გამოიყენე break, რათა ციკლი შეწყდეს მაშინვე, როცა ინდექსი გაუტოლდება 6-ს. მოცემულია მასივი: let numbers = [5, 12, 8, 130, 44]. გამოიყენე for ციკლი და მოძებნე პირველი რიცხვი, რომელიც 100-ზე მეტია. როგორც კი იპოვი, დაბეჭდე ის და გააჩერე ციკლი break-ის საშუალებით.


for(let i = 0; i <= 10; i++){
    if(i === 6)
        break
    console.log(i)
}

console.log('')

let numbers = [5, 12, 8, 130, 44]
for(let j = 0; j < numbers.length; j++){
    if(numbers[j] > 100){
        break
    }
    console.log(numbers[j])
}

console.log('')


// 7) დაწერე while (true) (უსასრულო) ციკლი. შიგნით შექმენი ცვლადი, რომელიც ყოველ ბიჯზე 1-ით იზრდება. როდესაც ცვლადის მნიშვნელობა 15-ს მიაღწევს, გამოიყენე break ციკლის შესაჩერებლად.

i = 0;
while(true){
    i++
    if(i ===15){
        break
    }
    console.log(i)
}

console.log('')

// 8) მოცემულია სახელების მასივი: let names = ["John", "Mary", "Jane", "STOP", "Patrick"]. გაიარე მასივი ციკლით და დაბეჭდე თითოეული სახელი. თუ შეხვდები ელემენტს "STOP", შეწყვიტე ციკლი break-ით ისე, რომ "მარიამი" არ დაბეჭდოს.

let names = ["John", "Mary", "Jane", "STOP", "Patrick"]

for(let i = 0; i < names.length; i++){
    if(names[i] === "STOP"){
        break
    }
    console.log(names[i-2])
}



// 9) შექმენით მასივი სადაც შეინახავთ  სხვადასხვა სახეობის ხილს, თქვენი დავალებაა, რომ forEach მეთოდის გამოყენებით ცალ - ცალკე გამოიტანოთ ხილის სახელები ისე, რომ წინ ეწეროს 'My favorite fruit is' - ხილის სახელი


let fruits = ["apple", "banana", "pinaple"]

fruits.forEach(fruit =>{
    console.log(`my favourite fruite is ${fruits}`)
})

console.log("")
// 10) მოცემულია რიცხვების მასივი: let numbers = [2, 4, 6, 8, 10]. forEach-ის დახმარებით გამოთვალე ამ რიცხვების ჯამი და დაბეჭდე შედეგი.

let number = [2, 4, 6, 8, 10]
let sums = 0
number.forEach(num =>{
    sums += num
})

console.log(sums)


console.log("")
// 11) მოცემულია ფასების მასივი: let prices = [10, 20, 30, 40]. forEach-ით დაბეჭდე თითოეული ელემენტი თავის ინდექსთან ერთად.

let prices = [10, 20, 30, 40]
let k = -1
prices.forEach(price =>{
    k++
    console.log(`${k} -  ${price}`)
})

console.log('')

// 12) მოცემულია რიცხვების მასივი: let scores = [45, 80, 32, 95, 60, 50]. forEach-ის გამოყენებით დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც 50-ზე მეტია ან ტოლია.

let scores = [45, 80, 32, 95, 60, 50]
scores.forEach(score =>{
    if(score >= 50)
        console.log(score)
})