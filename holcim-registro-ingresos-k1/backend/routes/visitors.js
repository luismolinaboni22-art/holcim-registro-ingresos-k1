import express from "express";
import { initDB } from "../db.js";

const router = express.Router();
let dbPromise = null;
const getDB = async () => {
  if (!dbPromise) dbPromise = initDB();
  return dbPromise;
};

router.post("/add", async (req, res) => {
  const db = await getDB();
  const data = req.body;
  const stmt = await db.run(
    `INSERT INTO visitors (cedula,nombre,empresa,visita_a,placa,motivo,induccion,carnet,hora_ingreso,hora_salida)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [data.cedula,data.nombre,data.empresa,data.visita_a,data.placa,data.motivo,data.induccion,data.carnet,data.hora_ingreso || new Date().toISOString(), data.hora_salida || null]
  );
  const v = await db.get("SELECT * FROM visitors WHERE id=?", [stmt.lastID]);
  res.json(v);
});

router.get("/active_count", async (req, res) => {
  const db = await getDB();
  const row = await db.get("SELECT COUNT(*) as cnt FROM visitors WHERE hora_salida IS NULL");
  res.json({ count: row.cnt });
});

router.post("/checkout/:id", async (req, res) => {
  const db = await getDB();
  const id = req.params.id;
  const hora = req.body.hora || new Date().toISOString();
  await db.run("UPDATE visitors SET hora_salida=? WHERE id=?", [hora, id]);
  const v = await db.get("SELECT * FROM visitors WHERE id=?", [id]);
  res.json(v);
});

router.get("/list", async (req, res) => {
  const db = await getDB();
  const rows = await db.all("SELECT * FROM visitors ORDER BY id DESC LIMIT 1000");
  res.json(rows);
});

export default router;
