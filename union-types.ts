// Union Type - รับได้หลาย Type
let pokemonId: string | number = 25;
pokemonId = "twenty-five";  // ✅ OK

// Literal Type - ค่าที่เฉพาะเจาะจง
type PokemonType = "fire" | "water" | "grass" | "electric";
let myType: PokemonType = "fire";
// myType = "ice";  // ❌ Error! ไม่อยู่ในตัวเลือก

// ใช้กับ Object
type Status = "loading" | "success" | "error";

interface ApiState {
    status: Status;
    data: unknown;
}

const state: ApiState = {
    status: "loading",  // ต้องเป็น 1 ใน 3 ค่านี้เท่านั้น
    data: null
};