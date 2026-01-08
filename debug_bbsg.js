console.log("=".repeat(60));
console.log("DEBUG: BBSG (Blum Blum Shub Generator)");
console.log("=".repeat(60));

const seed = 5;
const p = 7;
const q = 11;
const length = 25;

console.log("\n📝 INPUT PARAMETERS:");
console.log("   Seed (x₀):", seed);
console.log("   Prime p:", p);
console.log("   Prime q:", q);
console.log("   Keystream length:", length);

const n = p * q;
console.log("\n🔢 CALCULATION:");
console.log("   n = p × q = " + p + " × " + q + " =", n);

console.log("\n🔄 ITERATION PROCESS:");
console.log("   Formula: xᵢ₊₁ = (xᵢ)² mod n");
console.log("   Keystream byte: xᵢ mod 256");
console.log();

let x = seed;
const ks = [];

for (let i = 0; i < length; i++) {
    const prevX = x;
    x = (x * x) % n;
    const byte = x % 256;
    ks.push(byte);

    console.log(`   [${i.toString().padStart(2)}] x = (${prevX})² mod ${n} = ${prevX * prevX} mod ${n} = ${x.toString().padStart(3)} → byte: ${byte.toString().padStart(3)}`);
}

console.log("\n✅ GENERATED KEYSTREAM:");
console.log("   Length:", ks.length);
console.log("   Values:", ks.join(", "));

console.log("\n📊 KEYSTREAM STATISTICS:");
console.log("   Min value:", Math.min(...ks));
console.log("   Max value:", Math.max(...ks));
console.log("   Average:", (ks.reduce((a, b) => a + b, 0) / ks.length).toFixed(2));
console.log("   Unique values:", new Set(ks).size);

console.log("\n💡 CATATAN:");
console.log("   - Keystream ini akan digunakan untuk XOR cipher");
console.log("   - Seed harus dijaga kerahasiaannya");
console.log("   - Untuk keamanan nyata, gunakan p dan q yang sangat besar");
console.log("   - Nilai n=77 terlalu kecil untuk produksi");

console.log("\n" + "=".repeat(60));
