import express from "express";
import bcrypt from "bcryptjs";
import { initDB } from "../db.js";

const router = express.Router();
let dbPromise = null;
const getDB = async () => {
  if (!dbPromise) dbPromise = initDB();
  return dbPromise;
};

router.post("/create", async (req, res) => {
  const db = await getDB();
  const { email, password, role } = req.body;
  const hash = bcrypt.hashSync(password||'123', 10);
  try {
    const stmt = await db.run("INSERT INTO users (email,password,role) VALUES (?,?,?)",[email,hash,role||'user']);
    const u = await db.get("SELECT id,email,role FROM users WHERE id=?", [stmt.lastID]);
    res.json(u);
  } catch(e){
    res.status(400).json({error: e.message});
  }
});

router.get("/list", async (req, res) => {
  const db = await getDB();
  const rows = await db.all("SELECT id,email,role FROM users");
  res.json(rows);
});

export default router;
