console.log("=".repeat(60));
console.log("DEBUG: XOR CIPHER");
console.log("=".repeat(60));

function bbsg(seed, p, q, length) {
    const n = p * q;
    let x = seed;
    const ks = [];
    for (let i = 0; i < length; i++) {
        x = (x * x) % n;
        ks.push(x % 256);
    }
    return ks;
}

const text = "NIAAITNNVANTRDSRUESSIUWOO";
const seed = 5;
const p = 7;
const q = 11;

console.log("\n📝 INPUT:");
console.log("   Text:", text);
console.log("   Text length:", text.length);
console.log("   BBSG seed:", seed);
console.log("   BBSG p:", p);
console.log("   BBSG q:", q);

const keystream = bbsg(seed, p, q, text.length);

console.log("\n🔑 KEYSTREAM:");
console.log("   Length:", keystream.length);
console.log("   Values:", keystream.join(", "));

console.log("\n⚙️  XOR ENCRYPTION PROCESS:");
console.log("   Formula: ciphertext[i] = text[i] ⊕ keystream[i]");
console.log();
console.log("   Pos | Char | ASCII | Key | XOR Result | Cipher Char");
console.log("   " + "-".repeat(58));

let ciphertext = "";
for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const ascii = text.charCodeAt(i);
    const key = keystream[i];
    const xorResult = ascii ^ key;
    const cipherChar = String.fromCharCode(xorResult);
    ciphertext += cipherChar;

    const xorBinary = `${ascii.toString(2).padStart(8, '0')} ⊕ ${key.toString(2).padStart(8, '0')} = ${xorResult.toString(2).padStart(8, '0')}`;

    console.log(`   ${i.toString().padStart(2)}  | ${char.padEnd(4)} | ${ascii.toString().padStart(5)} | ${key.toString().padStart(3)} | ${xorResult.toString().padStart(10)} | ${cipherChar.charCodeAt(0) < 32 || cipherChar.charCodeAt(0) > 126 ? '(0x' + xorResult.toString(16).toUpperCase() + ')' : cipherChar.padEnd(11)}`);
}

console.log("\n✅ ENCRYPTED RESULT:");
console.log("   Ciphertext (raw):", ciphertext);
console.log("   Ciphertext (hex):", Array.from(ciphertext).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' '));

console.log("\n" + "=".repeat(60));
console.log("XOR DECRYPTION PROCESS (SAME OPERATION)");
console.log("=".repeat(60));

console.log("\n📝 INPUT:");
console.log("   Ciphertext:", ciphertext);
console.log("   Using SAME keystream");

console.log("\n⚙️  XOR DECRYPTION PROCESS:");
console.log("   Formula: plaintext[i] = ciphertext[i] ⊕ keystream[i]");
console.log();
console.log("   Pos | Cipher | ASCII | Key | XOR Result | Plain Char");
console.log("   " + "-".repeat(58));

let plaintext = "";
for (let i = 0; i < ciphertext.length; i++) {
    const char = ciphertext[i];
    const ascii = ciphertext.charCodeAt(i);
    const key = keystream[i];
    const xorResult = ascii ^ key;
    const plainChar = String.fromCharCode(xorResult);
    plaintext += plainChar;

    console.log(`   ${i.toString().padStart(2)}  | ${char.charCodeAt(0) < 32 || char.charCodeAt(0) > 126 ? '(0x' + ascii.toString(16).toUpperCase() + ')' : char.padEnd(6)} | ${ascii.toString().padStart(5)} | ${key.toString().padStart(3)} | ${xorResult.toString().padStart(10)} | ${plainChar.padEnd(10)}`);
}

console.log("\n✅ DECRYPTED RESULT:");
console.log("   Plaintext:", plaintext);
console.log("   Original:", text);
console.log("   Match:", plaintext === text ? "✓ SUCCESS" : "✗ FAILED");

console.log("\n💡 SIFAT XOR:");
console.log("   - A ⊕ B ⊕ B = A (self-inverse)");
console.log("   - Enkripsi dan dekripsi menggunakan operasi yang sama");
console.log("   - Keystream HARUS sama untuk enkripsi dan dekripsi");
console.log("   - Keystream TIDAK BOLEH digunakan ulang (one-time use)");

console.log("\n" + "=".repeat(60));
