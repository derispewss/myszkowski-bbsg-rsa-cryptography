function xorProcess(text, keystream) {
    let out = "";
    for (let i = 0; i < text.length; i++) {
        const t = text.charCodeAt(i);
        const k = keystream[i];
        out += String.fromCharCode(t ^ k);
    }
    return out;
}

module.exports = { xorProcess };
