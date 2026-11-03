// 1) ახსენით ფუნქციის სინტაქსი ჯავასკრიპტში (function keyword-ით შექმნილი ფუნქციის).

// pirvel rigshi vwer - functions , shemdeg mas gadavcemt parametrs (an parametrebs) , bolos ki returnit (an console.log - it) vabrunebt sasurel mnishvnelobas an moqmedebis shedegs


// 2) შექმენით ფუნქცია, რომელიც არგუმენტად მიიღებს გრადუსებში და დააბრუნებს მას ფარენგეიტში გადაყვანილს.

function conToFar(celcius){
    return (celcius * 1.8) + 32
}

console.log(conToFar(30))


console.log("--------------------------------------------")
// 3) შექმენით ფუნქცია, რომელიც მიიღებს მომხმარებლის სახელს, მისამართს და მეილს. (პარამეტრებს გაუწერეთ default მნიშვნელობები). თქვენი დავალებაა წინადადების სახით დააბრუნოთ იგი ფუნქციაში. შექმენით ცვლადი userData1 და userData2, ორივეში შეინახეთ ორი სხვადასხვა მომხმარებლის მონაცემები ფუნქციის სახით, ბოლოს კი ეს ცვლადები კონსოლში გამოიტანეთ.


function userData(name = "name", adress = "adress", mail = "mail"){
    return `name: ${name}; adress: ${adress} mail: ${mail}` 
}

const userData1 = userData("demetre", "tbilisi" , "demetre123@gmai.com")
console.log(userData1)

const userData2 = userData("giorgi", "tbilisi" , "giorgi@gmai.com")
console.log(userData2)