const { myszkowskiEncrypt, myszkowskiDecrypt } = require("./myszkowski");
const { bbsg } = require("./bbsg");
const { xorProcess } = require("./xor");
const { rsaEncrypt, rsaDecrypt } = require("./rsa");

// ===== INPUT =====
const PLAINTEXT = "UNIVERSITASDIANNUSWANTORO";
const KEY = "UDINUS";

// ===== RSA =====  
const pub = { e: 7, n: 187 };
const priv = { d: 23, n: 187 };

// ===== BBSG PARAM =====
const seed = 5;
const p = 7;
const q = 11;

// ===== ENKRIPSI =====
const m1 = myszkowskiEncrypt(PLAINTEXT, KEY);
const ks = bbsg(seed, p, q, m1.length);
const cipher = xorProcess(m1, ks);
const encSeed = rsaEncrypt(seed, pub.e, pub.n);

// ===== DEKRIPSI =====
const decSeed = rsaDecrypt(encSeed, priv.d, priv.n);
const ks2 = bbsg(decSeed, p, q, cipher.length);
const m2 = xorProcess(cipher, ks2);
const finalPlain = myszkowskiDecrypt(m2, KEY);

// ===== OUTPUT =====
console.log("Myszkowski Cipher :", m1);
console.log("Encrypted Seed   :", encSeed);
console.log("FINAL PLAINTEXT  :", finalPlain);
