const { myszkowskiEncrypt, myszkowskiDecrypt } = require("./myszkowski");
const { bbsg } = require("./bbsg");
const { xorProcess } = require("./xor");
const { rsaEncrypt, rsaDecrypt } = require("./rsa");

console.log("=".repeat(70));
console.log("        DEBUG: SISTEM ENKRIPSI HYBRID LENGKAP");
console.log("=".repeat(70));

const PLAINTEXT = "UNIVERSITASDIANNUSWANTORO";
const KEY = "UDINUS";
const pub = { e: 7, n: 187 };
const priv = { d: 23, n: 187 };
const seed = 5;
const p = 7;
const q = 11;

console.log("\n📋 KONFIGURASI SISTEM:");
console.log("   Plaintext:", PLAINTEXT);
console.log("   Myszkowski Key:", KEY);
console.log("   RSA Public Key: (e=" + pub.e + ", n=" + pub.n + ")");
console.log("   RSA Private Key: (d=" + priv.d + ", n=" + priv.n + ")");
console.log("   BBSG Seed:", seed);
console.log("   BBSG Primes: p=" + p + ", q=" + q);

console.log("\n" + "=".repeat(70));
console.log("TAHAP 1: ENKRIPSI MYSZKOWSKI");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   Input: " + PLAINTEXT);
console.log("   Key: " + KEY);

const m1 = myszkowskiEncrypt(PLAINTEXT, KEY);

console.log("\n✅ Hasil:");
console.log("   M1 (Myszkowski Cipher): " + m1);
console.log("   Panjang: " + m1.length + " karakter");

console.log("\n" + "=".repeat(70));
console.log("TAHAP 2: GENERATE KEYSTREAM BBSG");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   Seed: " + seed);
console.log("   n = p × q = " + p + " × " + q + " = " + (p * q));
console.log("   Panjang keystream: " + m1.length + " (sesuai panjang M1)");

const ks = bbsg(seed, p, q, m1.length);

console.log("\n✅ Hasil:");
console.log("   Keystream: [" + ks.join(", ") + "]");
console.log("   Panjang: " + ks.length + " bytes");

console.log("\n" + "=".repeat(70));
console.log("TAHAP 3: XOR ENCRYPTION");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   M1: " + m1);
console.log("   XOR dengan keystream");

const cipher = xorProcess(m1, ks);

console.log("\n✅ Hasil:");
console.log("   Ciphertext (raw): " + cipher);
console.log("   Ciphertext (hex): " + Array.from(cipher).map(c => c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase()).join(' '));
console.log("   Panjang: " + cipher.length + " bytes");

console.log("\n" + "=".repeat(70));
console.log("TAHAP 4: RSA ENCRYPTION (SEED)");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   Seed: " + seed);
console.log("   Enkripsi dengan public key (e=" + pub.e + ", n=" + pub.n + ")");
console.log("   Formula: c = " + seed + "^" + pub.e + " mod " + pub.n);

const encSeed = rsaEncrypt(seed, pub.e, pub.n);

console.log("\n✅ Hasil:");
console.log("   Encrypted Seed: " + encSeed);

console.log("\n" + "=".repeat(70));
console.log("📦 DATA YANG DIKIRIM:");
console.log("=".repeat(70));
console.log("\n   1. Ciphertext: " + cipher);
console.log("   2. Encrypted Seed: " + encSeed);
console.log("\n   Total data terenkripsi: " + cipher.length + " bytes + 1 integer");

console.log("\n\n");
console.log("=".repeat(70));
console.log("=".repeat(70));
console.log("        PROSES DEKRIPSI DIMULAI");
console.log("=".repeat(70));
console.log("=".repeat(70));

console.log("\n" + "=".repeat(70));
console.log("TAHAP 1: RSA DECRYPTION (SEED)");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   Encrypted Seed: " + encSeed);
console.log("   Dekripsi dengan private key (d=" + priv.d + ", n=" + priv.n + ")");
console.log("   Formula: m = " + encSeed + "^" + priv.d + " mod " + priv.n);

const decSeed = rsaDecrypt(encSeed, priv.d, priv.n);

console.log("\n✅ Hasil:");
console.log("   Decrypted Seed: " + decSeed);
console.log("   Original Seed: " + seed);
console.log("   Match: " + (decSeed === seed ? "✓" : "✗"));

console.log("\n" + "=".repeat(70));
console.log("TAHAP 2: REGENERATE KEYSTREAM BBSG");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   Seed: " + decSeed);
console.log("   n = p × q = " + p + " × " + q + " = " + (p * q));
console.log("   Panjang keystream: " + cipher.length);

const ks2 = bbsg(decSeed, p, q, cipher.length);

console.log("\n✅ Hasil:");
console.log("   Keystream: [" + ks2.join(", ") + "]");
console.log("   Keystream sama dengan enkripsi: " + (JSON.stringify(ks) === JSON.stringify(ks2) ? "✓" : "✗"));

console.log("\n" + "=".repeat(70));
console.log("TAHAP 3: XOR DECRYPTION");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   Ciphertext: " + cipher);
console.log("   XOR dengan keystream yang sama");

const m2 = xorProcess(cipher, ks2);

console.log("\n✅ Hasil:");
console.log("   M2 (setelah XOR): " + m2);
console.log("   M2 sama dengan M1: " + (m2 === m1 ? "✓" : "✗"));

console.log("\n" + "=".repeat(70));
console.log("TAHAP 4: DEKRIPSI MYSZKOWSKI");
console.log("=".repeat(70));

console.log("\n⚙️  Proses:");
console.log("   M2: " + m2);
console.log("   Key: " + KEY);

const finalPlain = myszkowskiDecrypt(m2, KEY);

console.log("\n✅ Hasil:");
console.log("   Final Plaintext: " + finalPlain);
console.log("   Original Plaintext: " + PLAINTEXT);
console.log("   Match: " + (finalPlain === PLAINTEXT ? "✓ SUCCESS!" : "✗ FAILED"));

console.log("\n" + "=".repeat(70));
console.log("📊 RINGKASAN HASIL");
console.log("=".repeat(70));

console.log("\n🔐 ENKRIPSI:");
console.log("   Plaintext:          " + PLAINTEXT);
console.log("   Myszkowski Cipher:  " + m1);
console.log("   Ciphertext (hex):   " + Array.from(cipher).map(c => c.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase()).join(' '));
console.log("   Encrypted Seed:     " + encSeed);

console.log("\n🔓 DEKRIPSI:");
console.log("   Encrypted Seed:     " + encSeed);
console.log("   Decrypted Seed:     " + decSeed);
console.log("   M2 (after XOR):     " + m2);
console.log("   Final Plaintext:    " + finalPlain);

console.log("\n✅ VERIFIKASI:");
console.log("   Seed recovery:      " + (decSeed === seed ? "✓" : "✗"));
console.log("   Keystream match:    " + (JSON.stringify(ks) === JSON.stringify(ks2) ? "✓" : "✗"));
console.log("   M1 recovery:        " + (m2 === m1 ? "✓" : "✗"));
console.log("   Plaintext recovery: " + (finalPlain === PLAINTEXT ? "✓" : "✗"));

console.log("\n🎯 KESIMPULAN:");
if (finalPlain === PLAINTEXT) {
    console.log("   ✅ SISTEM ENKRIPSI-DEKRIPSI BERHASIL!");
    console.log("   Semua tahap berjalan dengan benar.");
} else {
    console.log("   ❌ TERDAPAT KESALAHAN DALAM PROSES!");
}

console.log("\n" + "=".repeat(70));
