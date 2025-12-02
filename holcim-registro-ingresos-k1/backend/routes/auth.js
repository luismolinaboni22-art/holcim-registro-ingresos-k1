import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { initDB } from "../db.js";

const router = express.Router();
const secret = process.env.JWT_SECRET || "holcimKey";

let dbPromise = null;
const getDB = async () => {
  if (!dbPromise) dbPromise = initDB();
  return dbPromise;
};

// Ensure initial user
(async()=>{
  const db = await getDB();
  const existing = await db.get("SELECT * FROM users WHERE email=?", ["jorgemolinabonilla@gmail.com"]);
  if (!existing) {
    const hash = bcrypt.hashSync("123", 10);
    await db.run("INSERT INTO users (email, password, role) VALUES (?, ?, ?)", ["jorgemolinabonilla@gmail.com", hash, "admin"]);
    console.log("Usuario inicial creado");
  }
})();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const db = await getDB();
  const user = await db.get("SELECT * FROM users WHERE email=?", [email]);
  if (!user) return res.status(400).json({ msg: "Usuario no encontrado" });

  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return res.status(400).json({ msg: "Contraseña incorrecta" });

  const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, secret, { expiresIn: '12h' });

  res.json({ token, user: {email: user.email, role: user.role}});
});

export default router;
