import { hybridDecrypt, hybridEncrypt } from '../services/crypto/hybrid.js';

export const decryptAndProcess = async (req, res, next) => {
  try {
    const encryptedData = req.body.encryptedData;
    const encryptedAESKey = req.body.encryptedAESKey;

    const decrypted = hybridDecrypt(encryptedAESKey, encryptedData);

    res.json({
      ok: true,
      decrypted,
      /* aiResult */
    });

  } catch (err) {
    next(err);
  }
};


export const encryptAndProcess = async (req, res, next) => {
  try {
    const data = req.body.data;

    const encrypted = hybridEncrypt(data);

    res.json({
      ok: true,
      encrypted,
      /* aiResult */
    });

  } catch (err) {
    next(err);
  }
};