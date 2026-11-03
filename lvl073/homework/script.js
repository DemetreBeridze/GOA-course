// ==========================================
// 3) Strixonebis gaertianeba reduce()-it
// ==========================================
const words3 = ["Hello", " ", "World", "!"];

// JS-shi array-s aqvs reduce metodi, romelic igive principebiT mujaobs
const result3 = words3.reduce((acc, curr) => acc + curr, "");
console.log("3) Sheertebuli striqoni:", result3);


// ==========================================
// 4) Ricxvebis jami da namravli reduce()-it
// ==========================================
const numbers4 = [2, 3, 4];

// ricxvebis jami
const totalSum4 = numbers4.reduce((acc, curr) => acc + curr, 0);
// ricxvebis namravli
const totalProduct4 = numbers4.reduce((acc, curr) => acc * curr, 1);

console.log("4) Jami:", totalSum4, "| Namravli:", totalProduct4);


// ==========================================
// 5) Filter, Map da Reduce (luwi ricxvebi)
// ==========================================
const nums5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 1. filter -> datovebs mxolod luwebs
// 2. map -> luw ricxvebs gaamravlebs 3-ze
// 3. reduce -> ipovis darchenili ricxvebis jams
const totalSum5 = nums5
    .filter(x => x % 2 === 0)
    .map(x => x * 3)
    .reduce((acc, curr) => acc + curr, 0);

console.log("5) Luwlaris gamravlebis jami:", totalSum5);


// ==========================================
// 6) Sitqvebis filter, map da reduce
// ==========================================
const words6 = ["python", "java", "c", "javascript", "go"];

// 1. filter -> datovebs sitqvebs, romelta sigrze metia 3-ze (> 3)
// 2. map -> gadaiyvanis did asoebad (toUppercase)
// 3. reduce -> gaaertianebs ert winadadebad
const sentence6 = words6
    .filter(w => w.length > 3)
    .map(w => w.toUpperCase())
    .reduce((acc, curr) => acc + " " + curr);

console.log("6) Damushavebuli sitqvebi:", sentence6);


// ==========================================
// 7) dadebiti ricxvebi, kvadrati da jami
// ==========================================
const numbers7 = [-5, -2, 1, 2, 3, 4];

// 1. filter -> datovebs mxolod dadebit ricxvebs (> 0)
// 2. map -> aiqvans kvadratshi (x ** 2)
// 3. reduce -> ipovis kvadratebis jams
const totalSum7 = numbers7
    .filter(x => x > 0)
    .map(x => x ** 2)
    .reduce((acc, curr) => acc + curr, 0);

console.log("7) Dadebiti ricxvebis kvadratebis jami:", totalSum7);