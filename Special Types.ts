// any - ปิด Type checking (หลีกเลี่ยงถ้าเป็นไปได้!)
let anything: any = "hello";
anything = 123;  // ✅ ไม่ Error แต่ไม่ดี!

// unknown - Type ที่ปลอดภัยกว่า any
let uncertain: unknown = "hello";
// uncertain.toUpperCase();  // ❌ Error! ต้อง check type ก่อน
if (typeof uncertain === "string") {
    console.log(uncertain.toUpperCase());  // ✅ OK!
}

// void - Function ที่ไม่ return อะไร
function logPokemon(name: string): void {
    console.log(`Pokemon: ${name}`);
}

// never - Function ที่ไม่มีวัน return (throw error, infinite loop)
function throwError(message: string): never {
    throw new Error(message);
}

// Tuple - Array ที่มี Type และจำนวน element คงที่
let pokemonTuple: [string, number] = ["Pikachu", 25];
// pokemonTuple = [25, "Pikachu"];  // ❌ Error! ผิดลำดับ