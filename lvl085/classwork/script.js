// 1) შექმენით ობიექტი myInfo. დაამატეთ კუთვნილებები name, age, hobbies (array) და მეთოდი greet, რომელიც გამოიტანს მისალმების მესიჯს. დაბეჭდეთ მეთოდი.|

const myInfo = {
    name : "Demetre",
    age : 17,
    hobbies : ["programming" , "watching films", "photograpy"],
    greet : function() {
        console.log("HELLO!!")
    }
}

// 2) შექმენით ობიექტი car. შიგნით ჩააშენეთ სამი ობიექტი: Mercedes, BMW, Porsche. თითოეულს უნდა ჰქონდეს color, year, engine კუთვნილებები. Mercedes ობიექტში ჩააშენეთ model ობიექტი და მას გაუწერეთ  color, year, engine კუთვნილებები, ასევე მას დაუმატეთ displayInfo მეთოდი. bmw-ს დაუმატეთ displayHP და porsche-ს checkIssues. car-იდან მისი ყველა ობიექტის ყველა კუთვნილება/მეთოდი დაბეჭდეთ კონსოლში.

const car = {
    mercedes:{
        color : "black",
        year : 2015,
        engine : "2.5",
        model: {
            color : "black",
            year : 2010,
            engine: "3.0",
            displayInfo : function(){
                console.log("")
            }
        }
    },
    bmw:{
        color:"navy blue",
        year : 2020,
        engine : "5.0",
        displayHP : function(){
            console.log("BMW`s strength is ...")
        },
    },
    porsche:{
        color:"red",
        year:2022,
        engine: "4.0",
        checkIssues: function(){
            console.log("no error")
        }
    }
}

console.log(car.mercedes.model)
console.log(car.porsche.checkIssues())