const ages: number[] = [12, 22, 30, 15, 25];

const adults: number[] = ages.filter((age: number) => { return age >= 18; });
console.log(adults); // Output: [12, 22, 30, 25]    
