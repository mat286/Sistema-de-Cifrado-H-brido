import express from "express";
import { decryptAndProcess, encryptAndProcess } from "./routes/decrypt.routes.js";

const app = express();

app.use(express.json({ limit: "10mb" }));

app.use("/api/decrypt", decryptAndProcess);
app.use("/api/encrypt", encryptAndProcess);


export default app;
