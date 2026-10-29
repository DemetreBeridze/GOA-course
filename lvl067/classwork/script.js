// 1) გამოიყენეთ Do While, მოცემული პროგრამის დასაწერად:
// დაითვალეთ რიცხვები 0-დან 10-მდე. სანამ while-ის პირობას დაწერთ, იქამდე მინიმუმ ერთხელ უნდა გაიზარდოს count ცვლადი

let count = 0;

do{
    count++
    console.log(count)
}while(count < 10)

// 2) გადაუარეთ სიას: const mentors = ['random 1', 'random 2', 'Lika', 'random 3', 'random 4'].
// როდესაც for ციკლს 'Lika' შეხვდება break-ის მეშვეობით უნდა შეაჩეროს ციკლი. ციკლის გარეთ კი რაიმე დააკონსოლოგეთ, რაც მიანიშნებს მოცემული ელემენტის პოვნაზე.

const mentors = ['random 1', 'random 2', 'Lika', 'random 3', 'random 4'];

for(let i = 0; i < mentors.length; i++){
    if(mentors[i] === "Lika"){
        break
    }
    console.log(mentors[i])
}

console.log("i found the best teacher in the world - Lika")


// 3) შექმენით სია favArtists, სადაც თქვენი საყვარელი ბენდის/მომღერლების სახელებს შეინახავთ. გამოიყენეთ forEach, რათა კონსოლში გამოიტანოთ 'I listen to' თითოეული არტისტის წინ.

let favArtists = ["Drake", "Kendrik", "J Cole"];

favArtists.forEach(artists  => {
    console.log(`I listen to ${artists}`)
})