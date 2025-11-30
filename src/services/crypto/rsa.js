import crypto from "crypto";


function getPrivateKey() {
    const key = process.env.PRIVATE_KEY;
    if (!key) throw new Error("PRIVATE_KEY missing");
    return key.includes("\\n") ? key.replace(/\\n/g, "\n") : key;
}

function getPublicKey() {
    const key = process.env.PUBLIC_KEY;
    if (!key) throw new Error("PUBLIC_KEY missing");
    return key.includes("\\n") ? key.replace(/\\n/g, "\n") : key;
}


/**
 * Encripta
 * encripta con clave publica
 */
export function rsaEncryptWithPublicKey(plainText) {
    const encryptedBuffer = crypto.publicEncrypt(
        {
            key: getPublicKey(),
            padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
            oaepHash: "sha256"
        },
        Buffer.from(plainText, "utf8")
    );
    return encryptedBuffer.toString("base64");
}

/**
 * Decrypt
 * desencripta con clave privada
 */
export function rsaDecryptWithPrivateKey(cipherBase64) {
    const decryptedBuffer = crypto.privateDecrypt(
        {
            key: getPrivateKey(),
            padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
            oaepHash: "sha256"
        },
        Buffer.from(cipherBase64, "base64")
    );

    return decryptedBuffer.toString("utf8");
}
