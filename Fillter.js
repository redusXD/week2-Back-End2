"use strict";
const ages = [12, 22, 30, 15, 25];
const adults = ages.filter((age) => { return age >= 18; });
console.log(adults); // Output: [12, 22, 30, 25]    
