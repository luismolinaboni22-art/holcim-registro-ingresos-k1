import express from "express";
import { initDB } from "../db.js";

const router = express.Router();
let dbPromise = null;
const getDB = async () => {
  if (!dbPromise) dbPromise = initDB();
  return dbPromise;
};

router.get("/search", async (req, res) => {
  const db = await getDB();
  const qname = req.query.nombre || "";
  const qempresa = req.query.empresa || "";
  const desde = req.query.desde;
  const hasta = req.query.hasta;

  let sql = "SELECT * FROM visitors WHERE 1=1";
  const params = [];
  if (qname) { sql += " AND nombre LIKE ?"; params.push('%'+qname+'%'); }
  if (qempresa) { sql += " AND empresa LIKE ?"; params.push('%'+qempresa+'%'); }
  if (desde) { sql += " AND hora_ingreso >= ?"; params.push(desde); }
  if (hasta) { sql += " AND hora_ingreso <= ?"; params.push(hasta); }
  sql += " ORDER BY hora_ingreso DESC LIMIT 500";
  const rows = await db.all(sql, params);
  res.json(rows);
});

export default router;
