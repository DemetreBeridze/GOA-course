
// 3) userProfile
// კითხვა: შექმენით ობიექტი userProfile კუთვნილებებით username, email, isVerified (Boolean) და hobbies (Array). გამოიტანეთ თითოეული კუთვნილების მნიშვნელობა ცალ-ცალკე, შემდეგ hobbies მასივს დაამატეთ ერთი ახალი ელემენტი და განახლებული მასივი გამოიტანეთ.


const userProfile = {
  username: "giorgi_k",
  email: "giorgi@example.com",
  isVerified: true,
  hobbies: ["reading", "gaming"],
};

console.log("--- დავალება 3: userProfile ---");
console.log(userProfile.username);
console.log(userProfile.email);
console.log(userProfile.isVerified);
console.log(userProfile.hobbies);

userProfile.hobbies.push("hiking");
console.log(userProfile.hobbies);


console.assert(typeof userProfile.username === "string" && userProfile.username.length > 0, "3: username უნდა იყოს არაცარიელი სტრიქონი");
console.assert(typeof userProfile.email === "string" && userProfile.email.includes("@"), "3: email უნდა იყოს ვალიდური სტრიქონი");
console.assert(typeof userProfile.isVerified === "boolean", "3: isVerified უნდა იყოს Boolean");
console.assert(Array.isArray(userProfile.hobbies) && userProfile.hobbies.length === 3, "3: hobbies მასივში უნდა იყოს 3 ელემენტი");


// 4) book
// კითხვა: შექმენით ობიექტი book კუთვნილებებით title, author, pages (Number). გამოიტანეთ თითოეული მნიშვნელობა, დაამატეთ isRead კუთვნილება (false), შემდეგ მისი მნიშვნელობა შეცვალეთ true-ზე და წაშალეთ pages.


const book = {
  title: "1984",
  author: "George Orwell",
  pages: 328,
};

console.log("--- დავალება 4: book ---");
console.log(book.title);
console.log(book.author);
console.log(book.pages);

book.isRead = false;
book.isRead = true;
delete book.pages;

console.log(book);


console.assert(typeof book.title === "string" && book.title.length > 0, "4: title უნდა იყოს სტრიქონი");
console.assert(typeof book.author === "string" && book.author.length > 0, "4: author უნდა იყოს სტრიქონი");
console.assert(book.isRead === true, "4: isRead უნდა იყოს true");
console.assert(!("pages" in book), "4: pages კუთვნილება წაშლილი უნდა იყოს");



// 5) phone
// კითხვა: შექმენით ობიექტი phone კუთვნილებებით brand, model, storageGB (Number). ჩაანაცვლეთ model და storageGB, დაამატეთ color კუთვნილება, წაშალეთ brand და საბოლოო ობიექტი კონსოლში გამოიტანეთ.


const phone = {
  brand: "Apple",
  model: "iPhone 15",
  storageGB: 128,
};

phone.model = "iPhone 16";
phone["storageGB"] = 256;
phone.color = "Black";
delete phone.brand;

console.log("\n--- დავალება 5: phone ---");
console.log(phone);


console.assert(!("brand" in phone), "5: brand კუთვნილება წაშლილი უნდა იყოს");
console.assert(phone.model === "iPhone 16", "5: model უნდა იყოს განახლებული ('iPhone 16')");
console.assert(typeof phone.storageGB === "number" && phone.storageGB === 256, "5: storageGB უნდა იყოს 256 (Number)");
console.assert(typeof phone.color === "string" && phone.color.length > 0, "5: color კუთვნილება უნდა არსებობდეს");



// 6) movie
// კითხვა: შექმენით ობიექტი movie კუთვნილებებით name, releaseYear (Number), rating (Number) და genres (Array). გამოიტანეთ name და rating, დაამატეთ director კუთვნილება, განაახლეთ rating და წაშალეთ releaseYear.


const movie = {
  name: "Inception",
  releaseYear: 2010,
  rating: 8.8,
  genres: ["Sci-Fi", "Action"],
};

console.log("\n--- დავალება 6: movie ---");
console.log(movie.name);
console.log(movie.rating);

movie.director = "Christopher Nolan";
movie.rating = 9.0;
delete movie.releaseYear;

console.log(movie);

console.assert(typeof movie.name === "string" && movie.name.length > 0, "6: name უნდა იყოს სტრიქონი");
console.assert(typeof movie.director === "string" && movie.director.length > 0, "6: director უნდა იყოს დამატებული");
console.assert(typeof movie.rating === "number" && movie.rating === 9.0, "6: rating უნდა იყოს განახლებული (9.0)");
console.assert(!("releaseYear" in movie), "6: releaseYear წაშლილი უნდა იყოს");
console.assert(Array.isArray(movie.genres), "6: genres უნდა იყოს მასივი");



// 7) bankAccount
// კითხვა: შექმენით ობიექტი bankAccount კუთვნილებებით owner, balance (Number) და currency (String). გამოიტანეთ თითოეული მნიშვნელობა, გაზარდეთ balance კუთვნილების მნიშვნელობა, დაამატეთ isActive კუთვნილება და წაშალეთ currency.

const bankAccount = {
  owner: "Nino Beridze",
  balance: 1500,
  currency: "GEL",
};

console.log("\n--- დავალება 7: bankAccount ---");
console.log(bankAccount.owner);
console.log(bankAccount.balance);
console.log(bankAccount.currency);

bankAccount.balance = bankAccount.balance + 500;
bankAccount.isActive = true;
delete bankAccount.currency;

console.log(bankAccount);


console.assert(typeof bankAccount.owner === "string" && bankAccount.owner.length > 0, "7: owner უნდა იყოს სტრიქონი");
console.assert(typeof bankAccount.balance === "number" && bankAccount.balance === 2000, "7: balance უნდა იყოს გაზრდილი (2000)");
console.assert(typeof bankAccount.isActive === "boolean" && bankAccount.isActive === true, "7: isActive უნდა იყოს true");
console.assert(!("currency" in bankAccount), "7: currency წაშლილი უნდა იყოს");

console.log("ყველა ტესტმა წარმატებით ჩაიარა!");