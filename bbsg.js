function bbsg(seed, p, q, length) {
    const n = p * q;
    let x = seed;
    const ks = [];
    for (let i = 0; i < length; i++) {
        x = (x * x) % n;
        ks.push(x % 256); // full byte
    }
    return ks;
}

module.exports = { bbsg };
