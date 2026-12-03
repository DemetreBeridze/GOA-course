// 2) შექმენით arrow ფუნქცია, რომელიც მიიღებს ორ არგუმენტს string, number.
// ფუნქციამ string-ის თითოეული ასო number-ჯერ უნდა დააბრუნოს.
// მაგ. ('lika',2) --- 'lliikkaa'

const reapiteChar = (str, num) => {
    let result = ""

    for (const i of str){
        for(let j = 0 ; j < num; j++){
            result +=i
        }
    }

    return result
}


console.log(reapiteChar("lika", 2))

// 3) შექმენით arrow ფუნქცია, რომელიც მიიღებს სტრინგს და დააბრუნებს მხოლოდ სტრინგიდან ამოღებულ ხმოვნებს.

const getowels = str => {
    const vowels = "aeiouAEIOU"
    let result = ""

    for(const char of str){
        if (vowels.includes(char)) {
            result += char
        }
    }

    return result
}


console.log("JavaScript")
// 4) შექმენით arrow ფუნქცია, რომელიც გაიგებს ორი სტრინგი ერთმანეთის პალინდრომები არიან თუ არა.

const isPalindrome = str => {
    const normalized = str.toLowerCase();
    const reversed = normalized.split("").reverse().join("")
    if(str === reversed) {
        return true
    }
    else{
        return false
    }
}

console.log(isPalindrome("level"))


// 5) დაწერეთ arrow ფუნქცია, რომელიც იღებს მასივს და რიცხობრივ ცვლად limit-ს. ფუნქციამ უნდა დააბრუნოს მასივი მხოლოდ იმ რიცხვებით, რომლებიც limit-ს არ აღემატება.



const isMore = (arr , limit) => {
    result = ""
    for (let i = 0; i = arr.length -1; i ++){
        if(arr[i] < limit) {
            result += i
        }
    }
    return result
}



// 6) დაწერეთ arrow ფუნქცია, რომელიც მიიღებს მასივს და სტრინგს. თუ სტრინგი არსებობს მასივში - დააბრუნეთ true, თუ არა - false.