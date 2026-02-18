// Object Type - กำหนด Type ตรงๆ
let pokemon: { name: string; id: number; types: string[] } = {
    name: "Pikachu",
    id: 25,
    types: ["electric"]
};

// Optional property ใช้ ?
let trainer: { name: string; age?: number } = {
    name: "Ash"
    // age เป็น optional ไม่ใส่ก็ได้
};

// Readonly property
let config: { readonly apiUrl: string } = {
    apiUrl: "https://pokeapi.co/api/v2"
};
// config.apiUrl = "xxx";  // ❌ Error! Cannot assign to 'apiUrl'

console.log(pokemon.name);  // "Pikachu"
console.log(trainer.age);   // undefined