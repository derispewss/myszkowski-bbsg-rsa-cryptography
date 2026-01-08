function getKeyRanks(key) {
    const chars = key.toUpperCase().split("");

    const sortedUnique = [...new Set(chars)].sort();

    const rankMap = {};
    sortedUnique.forEach((ch, i) => {
        rankMap[ch] = i + 1;
    });

    return chars.map(ch => rankMap[ch]);
}


function myszkowskiEncrypt(plaintext, key) {
    plaintext = plaintext.replace(/\s/g, "").toUpperCase();
    key = key.toUpperCase();

    const cols = key.length;
    const rows = Math.ceil(plaintext.length / cols);
    const ranks = getKeyRanks(key);

    const table = Array.from({ length: rows }, () =>
        Array(cols).fill("")
    );

    let k = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (k < plaintext.length) {
                table[r][c] = plaintext[k++];
            }
        }
    }

    const groups = {};
    ranks.forEach((r, i) => {
        if (!groups[r]) groups[r] = [];
        groups[r].push(i);
    });

    let cipher = "";
    Object.keys(groups)
        .map(Number)
        .sort((a, b) => a - b)
        .forEach(rank => {
            const g = groups[rank];

            if (g.length === 1) {
                const c = g[0];
                for (let r = 0; r < rows; r++) {
                    if (table[r][c]) cipher += table[r][c];
                }
            } else {
                for (let r = 0; r < rows; r++) {
                    for (let c of g) {
                        if (table[r][c]) cipher += table[r][c];
                    }
                }
            }
        });

    return cipher;
}

function myszkowskiDecrypt(ciphertext, key) {
    ciphertext = ciphertext.toUpperCase();
    key = key.toUpperCase();

    const cols = key.length;
    const rows = Math.ceil(ciphertext.length / cols);
    const ranks = getKeyRanks(key);

    const table = Array.from({ length: rows }, () =>
        Array(cols).fill("")
    );

    const groups = {};
    ranks.forEach((r, i) => {
        if (!groups[r]) groups[r] = [];
        groups[r].push(i);
    });

    const totalCells = ciphertext.length;
    const fullRows = Math.floor(totalCells / cols);
    const remainingCells = totalCells % cols;

    function getFilledCellsForColumn(colIndex) {
        if (colIndex < remainingCells) {
            return fullRows + 1;
        } else {
            return fullRows;
        }
    }

    let k = 0;
    Object.keys(groups)
        .map(Number)
        .sort((a, b) => a - b)
        .forEach(rank => {
            const g = groups[rank];

            if (g.length === 1) {
                const c = g[0];
                const cellsToFill = getFilledCellsForColumn(c);
                for (let r = 0; r < cellsToFill; r++) {
                    if (k < ciphertext.length) table[r][c] = ciphertext[k++];
                }
            } else {
                for (let r = 0; r < rows; r++) {
                    for (let c of g) {
                        const cellPosition = r * cols + c;
                        if (cellPosition < totalCells) {
                            if (k < ciphertext.length) table[r][c] = ciphertext[k++];
                        }
                    }
                }
            }
        });

    let plain = "";
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (table[r][c]) plain += table[r][c];
        }
    }

    return plain;
}

module.exports = {
    myszkowskiEncrypt,
    myszkowskiDecrypt
};
