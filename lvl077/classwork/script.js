// 1) დაწერე function expression, რომელიც მიიღებს პროდუქტის რაოდენობასა და მის ფასს და დააბრუნებს საბოლოო ღირებულებას.

const calculatePrice = function(number =1, price = 1){
    return number * price
}

console.log(calculatePrice(10,22))
// 2) დაწერე function expression, რომელიც მიიღებს პროდუქტის ამჟამინდელ ფასს და პროცენტს. შენი დავალებაა დააბრუნო ფასდაკლების შემდეგ რა ფასი ექნება პროდუქტს..

const calculateDiscount = function(price , percent){
    return price - (price * percent / 100)
}

console.log(calculateDiscount(100 , 10))

// 3) შექმენი მთავარი ფუნქცია greeting, რომელიც მიიღებს firstName და lastName არგუმენტებს და დააბრუნებს მისალმებას.შენი დავალებაა დაწერო upperCase(word) ფუნქცია, რომელიც დაბრუნებულ პასუხს აიყვანს upeercase-ში.

function greeting(firstName , lasrName){
    return `HELLO ${firstName} ${lasrName}`
}

function upperCase(greeting){
    return greeting.upperCase
}


console.log(upperCase("demetre" , "beridze"))