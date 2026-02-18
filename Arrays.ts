// วิธีที่ 1: Type[]
let pokemonNames: string[] = ["Bulbasaur", "Charmander", "Squirtle"];
let pokemonIds: number[] = [1, 4, 7];

// วิธีที่ 2: Array (Generic syntax)
let levels: Array = [5, 10, 15];

// Mixed array ด้วย Union Type
let mixedData: (string | number)[] = ["Pikachu", 25, "Electric"];

// การเข้าถึง element
console.log(pokemonNames[0]);  // "Bulbasaur"
console.log(pokemonIds.length);  // 3

// Array methods ทำงานปกติ
pokemonNames.push("Pikachu");
const upperNames = pokemonNames.map(name => name.toUpperCase());