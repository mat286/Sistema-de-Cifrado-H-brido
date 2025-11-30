import { aesEncrypt, aesDecrypt } from "./aes.js";
import { rsaEncryptWithPublicKey, rsaDecryptWithPrivateKey } from "./rsa.js";
import crypto from "crypto";

/**
 * FRONTEND → SERVER
 * Empaqueta todo para enviar de forma segura
 */
export function hybridEncrypt(data) {
    // 1. Generamos clave AES random (32 bytes = 256 bits)
    const aesKey = crypto.randomBytes(32).toString("hex");

    // 2. Encriptamos datos con AES
    const encryptedData = aesEncrypt(data, aesKey);

    // 3. Encriptamos la clave AES con RSA
    const encryptedAESKey = rsaEncryptWithPublicKey(aesKey);

    return {
        aesKey: encryptedAESKey,
        data: encryptedData
    };
}

/**
 * SERVER → FRONTEND
 * Desencripta AES_KEY con RSA y luego los datos con AES
 */
export function hybridDecrypt(encryptedAESKey, encryptedData) {
    const aesKey = rsaDecryptWithPrivateKey(encryptedAESKey);
    const data = aesDecrypt(encryptedData, aesKey);
    return data;
}
