import CryptoJS from "crypto-js";

/**
 * Encripta datos con AES (Clave secreta compartida)
 */
export function aesEncrypt(data, aesKey) {
    const jsonString = typeof data === "string" ? data : JSON.stringify(data);
    return CryptoJS.AES.encrypt(jsonString, aesKey).toString();
}

/**
 * Desencripta datos AES en formato CryptoJS (U2FsdGVkX1...)
 */
export function aesDecrypt(cipherText, aesKey) {
    const bytes = CryptoJS.AES.decrypt(cipherText, aesKey);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    if (!decrypted) throw new Error("Error decrypting AES data");

    try {
        return JSON.parse(decrypted);
    } catch {
        return decrypted;
    }
}
