import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDB } from "./db.js";
import auth from "./routes/auth.js";
import visitors from "./routes/visitors.js";
import reports from "./routes/reports.js";
import users from "./routes/users.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", auth);
app.use("/visitors", visitors);
app.use("/reports", reports);
app.use("/users", users);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Servidor iniciado en puerto " + PORT));
