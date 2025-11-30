# 🔐 Documentación Simulador PHALA (Sistema de Cifrado Híbrido (AES + RSA))

Este documento explica cómo funciona el sistema de **cifrado híbrido** implementado en tu backend, incluyendo:

* Conceptos
* Flujo FRONTEND → SERVER → FRONTEND
* Explicación de por qué AES y RSA juntos
* Descripción completa de las funciones
* Descripción completa de los endpoints

---

# 🚀 1. ¿Qué es un sistema de cifrado híbrido?

Un sistema de **cifrado híbrido** combina dos tipos de criptografía:

### ✔ **AES (Simétrico)**

* Muy rápido.
* Ideal para cifrar datos grandes (JSON, strings grandes, archivos).
* Usa una *clave secreta*.
* El receptor necesita la misma clave para descifrar.

### ✔ **RSA (Asimétrico)**

* Mucho más seguro para transmitir claves.
* No depende de compartir contraseñas.
* Usa **clave pública** para cifrar y **clave privada** para descifrar.
* NO sirve para cifrar datos grandes (solo textos cortos, como claves AES).

### Por eso se combinan:

1. Se genera una **clave AES aleatoria**.
2. Se cifran los datos grandes con AES.
3. Se cifra la clave AES con RSA.
4. Se envía TODO al servidor.

Esto garantiza **velocidad + seguridad máxima**.

---

# 🔄 2. Flujo completo del cifrado híbrido

## 📤 FRONTEND → SERVER

1. Se genera una clave AES aleatoria.
2. Se cifran los datos (JSON) con AES.
3. Se cifra la clave AES con RSA (clave pública del servidor).
4. Se envían:

   ```json
   {
     "encryptedData": "...",
     "encryptedAESKey": "..."
   }
   ```

## 📥 SERVER

1. Descifra la clave AES usando RSA (clave privada).
2. Usa esa clave para descifrar los datos AES.
3. Procesa o devuelve la información.

## 📤 SERVER → FRONTEND

Opcionalmente, el server puede volver a usar `hybridEncrypt()` para devolver respuesta cifrada.

---

# 🔑 3. Tamaños de datos y seguridad

### ✔ **Los datos cifrados con AES pueden tener cualquier tamaño**

AES maneja bytes ilimitados.

### ✔ **La clave AES siempre tiene el mismo tamaño**

* 32 bytes (256 bits) → convertidos a HEX → 64 caracteres.

### ✔ **El texto cifrado RSA también tiene tamaño fijo**

Depende del tamaño de la clave RSA:

* Si es 2048 bits → el cifrado ocupa **256 bytes en base64**.
* Es SIEMPRE igual sin importar el tamaño de la clave AES.

---

# 📁 4. Estructura del proyecto

```
src/
 ├─ app.js
 ├─ index.js
 ├─ routes/
 │    └─ decrypt.routes.js
 └─ services/
      └─ crypto/
            ├─ aes.js
            ├─ rsa.js
            └─ hybrid.js
```

---

# ⚙️ 5. Endpoints

## **POST /api/encrypt**

Cifra datos con AES y luego cifra la clave AES con RSA.

### 📩 Body:

```json
{
  "data": { "ejemplo": 123 }
}
```

### 📤 Respuesta:

```json
{
  "ok": true,
  "encrypted": {
    "aesKey": "<clave AES cifrada con RSA>",
    "data": "<datos cifrados con AES>"
  }
}
```

---

## **POST /api/decrypt**

Descifra la clave AES con RSA + descifra los datos AES.

### 📩 Body:

```json
{
  "encryptedData": "...",
  "encryptedAESKey": "..."
}
```

### 📤 Respuesta:

```json
{
  "ok": true,
  "decrypted": { "ejemplo": 123 }
}
```

---

# 🧩 6. Funciones internas y explicación técnica

## 🔹 `aesEncrypt(data, aesKey)`

* Convierte el `data` a string.
* Usa AES‑256 bajo CryptoJS.
* Genera texto cifrado formato `U2FsdGVkX1...` (sal + IV incluido).

## 🔹 `aesDecrypt(cipher, aesKey)`

* Descifra usando la misma clave AES.
* Intenta parsear JSON.

---

## 🔹 `rsaEncryptWithPublicKey(text)`

* Usa `publicEncrypt()`.
* Padding seguro `RSA_PKCS1_OAEP_PADDING`.
* Retorna base64.

## 🔹 `rsaDecryptWithPrivateKey(cipher)`

* Descifra usando la clave privada.
* Devuelve el texto original.

---

## 🔹 `hybridEncrypt(data)`

1. Genera clave AES aleatoria: `crypto.randomBytes(32)`.
2. Cifra los datos usando AES.
3. Cifra la clave AES usando RSA.

Retorna:

```json
{
  "aesKey": "<AES key encriptada>",
  "data": "<datos encriptados>",
}
```

---

## 🔹 `hybridDecrypt(encryptedAESKey, encryptedData)`

1. Descifra AES key con RSA.
2. Descifra los datos AES.
3. Devuelve JSON/string original.

---

# 📌 7. Requisitos de entorno

Asegurate de tener en `.env`:

```
PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n ... \n-----END PRIVATE KEY-----"
PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\n ... \n-----END PUBLIC KEY-----"
```

> Importante: si lo pegás como una sola línea, usar doble barra `\n`.

---

# 🛡️ 8. Seguridad

* AES‑256 + RSA‑2048/4096 es estándar militar.
* OAEP es el padding recomendado.
* CryptoJS incluye sal y vector IV automáticamente.
* No se reutilizan claves AES (una por request → muy seguro).

---

# 🎯 9. Conclusión

Con este sistema híbrido:

* Podés enviar información sensible sin exponer claves.
* Los datos pueden ser enormes.
* El server nunca recibe la clave AES sin cifrar.
* RSA garantiza que nadie pueda interceptar la clave.

