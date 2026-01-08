console.log("=".repeat(60));
console.log("DEBUG: RSA ENCRYPTION & DECRYPTION");
console.log("=".repeat(60));

function modPow(base, exp, mod) {
    let res = 1n;
    let b = BigInt(base), e = BigInt(exp), m = BigInt(mod);
    while (e > 0n) {
        if (e & 1n) res = (res * b) % m;
        b = (b * b) % m;
        e >>= 1n;
    }
    return res;
}

const message = 5;
const publicKey = { e: 7, n: 187 };
const privateKey = { d: 23, n: 187 };

console.log("\n📝 RSA PARAMETERS:");
console.log("   Message (seed):", message);
console.log("   Public Key: (e=" + publicKey.e + ", n=" + publicKey.n + ")");
console.log("   Private Key: (d=" + privateKey.d + ", n=" + privateKey.n + ")");

console.log("\n🔍 KEY GENERATION INFO:");
console.log("   n = p × q");
console.log("   Untuk n=187, faktorisasi: 187 = 11 × 17");
console.log("   φ(n) = (p-1)(q-1) = 10 × 16 = 160");
console.log("   e × d ≡ 1 (mod φ(n))");
console.log("   7 × 23 = 161 ≡ 1 (mod 160) ✓");

console.log("\n" + "=".repeat(60));
console.log("ENCRYPTION PROCESS");
console.log("=".repeat(60));

console.log("\n📐 FORMULA:");
console.log("   c = m^e mod n");
console.log("   c = " + message + "^" + publicKey.e + " mod " + publicKey.n);

console.log("\n⚙️  CALCULATION STEPS:");
const directCalc = Math.pow(message, publicKey.e);
console.log("   Step 1: " + message + "^" + publicKey.e + " = " + directCalc);
console.log("   Step 2: " + directCalc + " mod " + publicKey.n + " = " + (directCalc % publicKey.n));

console.log("\n🔢 MODULAR EXPONENTIATION (Binary Method):");
console.log("   Exponent " + publicKey.e + " in binary: " + publicKey.e.toString(2));
console.log();

let result = 1n;
let base = BigInt(message);
let exp = BigInt(publicKey.e);
const mod = BigInt(publicKey.n);
let step = 0;

console.log("   Step | Exp (bin) | Operation              | Result");
console.log("   " + "-".repeat(60));

while (exp > 0n) {
    const bit = exp & 1n;
    const expBin = exp.toString(2).padStart(3, '0');

    if (bit) {
        const prevResult = result;
        result = (result * base) % mod;
        console.log(`   ${step.toString().padStart(4)} | ${expBin}       | res = (${prevResult} × ${base}) mod ${mod} | ${result}`);
    } else {
        console.log(`   ${step.toString().padStart(4)} | ${expBin}       | (skip, bit=0)          | ${result}`);
    }

    const prevBase = base;
    base = (base * base) % mod;
    exp >>= 1n;

    if (exp > 0n) {
        console.log(`        |           | base = (${prevBase})² mod ${mod}   | base=${base}`);
    }

    step++;
}

const ciphertext = Number(result);
console.log("\n✅ ENCRYPTED RESULT:");
console.log("   Ciphertext:", ciphertext);

console.log("\n" + "=".repeat(60));
console.log("DECRYPTION PROCESS");
console.log("=".repeat(60));

console.log("\n📐 FORMULA:");
console.log("   m = c^d mod n");
console.log("   m = " + ciphertext + "^" + privateKey.d + " mod " + privateKey.n);

console.log("\n⚙️  CALCULATION:");
console.log("   Using modular exponentiation...");

const decrypted = Number(modPow(ciphertext, privateKey.d, privateKey.n));

console.log("\n✅ DECRYPTED RESULT:");
console.log("   Decrypted message:", decrypted);
console.log("   Original message:", message);
console.log("   Match:", decrypted === message ? "✓ SUCCESS" : "✗ FAILED");

console.log("\n📊 VERIFICATION:");
console.log("   Encryption: " + message + "^" + publicKey.e + " mod " + publicKey.n + " = " + ciphertext);
console.log("   Decryption: " + ciphertext + "^" + privateKey.d + " mod " + privateKey.n + " = " + decrypted);
console.log("   Round-trip: " + message + " → " + ciphertext + " → " + decrypted);

console.log("\n💡 CATATAN KEAMANAN:");
console.log("   ⚠️  n=187 SANGAT KECIL dan mudah difaktorkan!");
console.log("   ⚠️  Untuk produksi, gunakan n minimal 2048-bit");
console.log("   ⚠️  n=187 = 11 × 17 (dapat difaktorkan dalam milidetik)");
console.log("   ✓  Untuk keamanan nyata:");
console.log("      - Gunakan library crypto standar (OpenSSL, crypto)");
console.log("      - Minimal RSA-2048, rekomendasi RSA-4096");
console.log("      - Gunakan padding scheme (OAEP, PSS)");

console.log("\n🎯 PENGGUNAAN DALAM SISTEM:");
console.log("   - RSA mengenkripsi seed BBSG");
console.log("   - Encrypted seed dikirim bersama ciphertext");
console.log("   - Penerima dekripsi seed dengan private key");
console.log("   - Seed digunakan untuk regenerasi keystream BBSG");

console.log("\n" + "=".repeat(60));
