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

function rsaEncrypt(m, e, n) {
    return Number(modPow(m, e, n));
}

function rsaDecrypt(c, d, n) {
    return Number(modPow(c, d, n));
}

module.exports = { rsaEncrypt, rsaDecrypt };
