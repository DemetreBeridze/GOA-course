// 1) შექმენით ობიქეტი myInfo კუთვნილებებით name, surname, age, languages (Array მონაცემის ტიპის). ცალ-ცალკე გამოიტანეთ თითოეული კუთვნილების მნიშვ

let myInfo = {
    name :  "demetre",
    surname : "beridze",
    gae : 17,
    languages : ["Python", "HTML", "CSS", "JS"]
}

console.log(myInfo.name)
console.log(myInfo.surname)
console.log(myInfo.age)
console.log(myInfo.languages)


// 2) შექმენით ობიექტი Java. გადაეცით კუთვნილებები yearOfRelease, developer, users. გამოიტანეთ თითოეული მნიშვნელობა, შემდეგ მასში დაამატეთ ახალი კუთვნილება (თქვენი ფანტაზიით მოიფიქრეთ რას დაამატებთ) და ამოშალეთ users კუთვნილება

let Java = {
    yearOfRelease : 2000,
    developer : "Giorgi",
    users : 20000000
}

console.log(Java.yearOfRelease)
console.log(Java.developer)
console.log(Java.users)

delete Java.users

Java.nationality = "Georgian"

console.log(Java)

// 3) შექმენით ობიექტი MotorCycle, გადეცით model, name, price (Number მონაცემის ტიპის). ჩაანაცვლეთ name და price და დაამატეთ horsePower კუთვნილება. ბოლოს ამოშალეთ price და საბოლოო ობიექტი კონსოლში გამოიტანეთ.

let MotorCycle = {
    model : "M-17",
    name : "Vespa",
    price : 5000 ,
}

MotorCycle.name = "Yamaha"
MotorCycle.price = 7000

MotorCycle.horsePower = 150

delete MotorCycle.price

console.log(MotorCycle)