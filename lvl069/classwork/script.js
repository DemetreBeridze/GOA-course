// 1) დაწერეთ map, რომელიც სიტყვების მასივიდან ახალ მასივში დაამატებს თითოეული სიტყვის ბოლო ასოს.

let movies = ["se7ne", "good will humting", "zodiac", "birdman", "hail mary"]

let newMovies = movies.map(movie =>{
    return movie.slice(-1)
})

console.log(newMovies)


// 2) დაწერეთ filter, რომელიც [1, 3.14, 'javaScript', true, 'Hello World', 82] მასივს გაფილტრავს და ახალ სიაში დატოვებს მხოლოდ სტრინგ მონაცემებს.


let arr = [1, 3.14, 'javaScript', true, 'Hello World', 82]

let stringArr = arr.filter(item =>{
    return typeof item === "string"
})

console.log(stringArr)


// 3) findIndex მეთოდით სიტყვების მასივიდან დააბრუნეთ იმ ელემენტის ინდექსი, რომელიც ასო 'L' ზე იწყება.

const wordList = ["apple", "Lemon", "banana", "lime"]

let targetIndex = wordList.findIndex(word => word[0] === "L")

console.log(targetIndex)