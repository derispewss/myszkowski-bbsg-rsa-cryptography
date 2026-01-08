console.log("=".repeat(60));
console.log("DEBUG: MYSZKOWSKI CIPHER");
console.log("=".repeat(60));

const PLAINTEXT = "UNIVERSITASDIANNUSWANTORO";
const KEY = "UDINUS";

console.log("\n📝 INPUT:");
console.log("   Plaintext:", PLAINTEXT);
console.log("   Key:", KEY);
console.log("   Plaintext Length:", PLAINTEXT.length);

function getKeyRanks(key) {
    const chars = key.toUpperCase().split("");
    const sortedUnique = [...new Set(chars)].sort();
    const rankMap = {};
    sortedUnique.forEach((ch, i) => {
        rankMap[ch] = i + 1;
    });
    return chars.map(ch => rankMap[ch]);
}

const ranks = getKeyRanks(KEY);
console.log("\n🔑 KEY ANALYSIS:");
console.log("   Key chars:  ", KEY.split("").join("  "));
console.log("   Ranks:      ", ranks.join("  "));
console.log("   Unique sorted:", [...new Set(KEY.split(""))].sort().join(", "));

const cols = KEY.length;
const rows = Math.ceil(PLAINTEXT.length / cols);

console.log("\n📊 TABLE DIMENSIONS:");
console.log("   Columns:", cols);
console.log("   Rows:", rows);
console.log("   Total cells:", rows * cols);
console.log("   Filled cells:", PLAINTEXT.length);
console.log("   Empty cells:", (rows * cols) - PLAINTEXT.length);

const table = Array.from({ length: rows }, () => Array(cols).fill(""));
let k = 0;
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (k < PLAINTEXT.length) {
            table[r][c] = PLAINTEXT[k++];
        }
    }
}

console.log("\n📋 ENCRYPTION TABLE (filled row by row):");
console.log("     ", KEY.split("").map((ch, i) => `${ch}(${ranks[i]})`).join(" "));
console.log("     ", "-".repeat(cols * 4));
for (let r = 0; r < rows; r++) {
    const rowStr = table[r].map(ch => ch || " ").join("  ");
    console.log(`   R${r}: ${rowStr}`);
}

const groups = {};
ranks.forEach((r, i) => {
    if (!groups[r]) groups[r] = [];
    groups[r].push(i);
});

console.log("\n🔢 COLUMN GROUPS (by rank):");
Object.keys(groups).map(Number).sort((a, b) => a - b).forEach(rank => {
    const g = groups[rank];
    const letters = g.map(c => KEY[c]).join(", ");
    const type = g.length === 1 ? "single (read down)" : "duplicate (read row-wise)";
    console.log(`   Rank ${rank}: columns [${g}] = [${letters}] - ${type}`);
});

console.log("\n🔐 ENCRYPTION PROCESS (reading by rank order):");
let cipher = "";
Object.keys(groups)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach(rank => {
        const g = groups[rank];
        let chunk = "";

        if (g.length === 1) {
            const c = g[0];
            for (let r = 0; r < rows; r++) {
                if (table[r][c]) chunk += table[r][c];
            }
            console.log(`   Rank ${rank} (col ${c}): ${chunk}`);
        } else {
            for (let r = 0; r < rows; r++) {
                for (let c of g) {
                    if (table[r][c]) chunk += table[r][c];
                }
            }
            console.log(`   Rank ${rank} (cols ${g}): ${chunk}`);
        }
        cipher += chunk;
    });

console.log("\n✅ ENCRYPTED RESULT:");
console.log("   Ciphertext:", cipher);
console.log("   Length:", cipher.length);

console.log("\n" + "=".repeat(60));
console.log("DECRYPTION PROCESS");
console.log("=".repeat(60));

console.log("\n📝 INPUT:");
console.log("   Ciphertext:", cipher);
console.log("   Key:", KEY);

const decTable = Array.from({ length: rows }, () => Array(cols).fill(""));

const totalCells = cipher.length;
const fullRows = Math.floor(totalCells / cols);
const remainingCells = totalCells % cols;

console.log("\n📊 CELL DISTRIBUTION:");
console.log("   Total cells to fill:", totalCells);
console.log("   Full rows:", fullRows);
console.log("   Remaining cells in last row:", remainingCells);

function getFilledCellsForColumn(colIndex) {
    if (colIndex < remainingCells) {
        return fullRows + 1;
    } else {
        return fullRows;
    }
}

console.log("\n📋 CELLS PER COLUMN:");
for (let c = 0; c < cols; c++) {
    const cells = getFilledCellsForColumn(c);
    console.log(`   Column ${c} (${KEY[c]}): ${cells} cells`);
}

console.log("\n🔓 DECRYPTION PROCESS (filling by rank order):");
k = 0;
Object.keys(groups)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach(rank => {
        const g = groups[rank];
        let chunk = "";

        if (g.length === 1) {
            const c = g[0];
            const cellsToFill = getFilledCellsForColumn(c);
            for (let r = 0; r < cellsToFill; r++) {
                if (k < cipher.length) {
                    decTable[r][c] = cipher[k];
                    chunk += cipher[k];
                    k++;
                }
            }
            console.log(`   Rank ${rank} (col ${c}): reading ${chunk} (${cellsToFill} cells)`);
        } else {
            for (let r = 0; r < rows; r++) {
                for (let c of g) {
                    const cellPosition = r * cols + c;
                    if (cellPosition < totalCells) {
                        if (k < cipher.length) {
                            decTable[r][c] = cipher[k];
                            chunk += cipher[k];
                            k++;
                        }
                    }
                }
            }
            console.log(`   Rank ${rank} (cols ${g}): reading ${chunk}`);
        }
    });

console.log("\n📋 DECRYPTION TABLE (after filling):");
console.log("     ", KEY.split("").map((ch, i) => `${ch}(${ranks[i]})`).join(" "));
console.log("     ", "-".repeat(cols * 4));
for (let r = 0; r < rows; r++) {
    const rowStr = decTable[r].map(ch => ch || " ").join("  ");
    console.log(`   R${r}: ${rowStr}`);
}

let plain = "";
for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
        if (decTable[r][c]) plain += decTable[r][c];
    }
}

console.log("\n✅ DECRYPTED RESULT:");
console.log("   Plaintext:", plain);
console.log("   Expected:", PLAINTEXT);
console.log("   Match:", plain === PLAINTEXT ? "✓ SUCCESS" : "✗ FAILED");

console.log("\n" + "=".repeat(60));
