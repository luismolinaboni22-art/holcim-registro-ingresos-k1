import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const initDB = async () => {
  const db = await open({
    filename: path.join(__dirname, 'holcim.db'),
    driver: sqlite3.Database
  });

  await db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT
);

CREATE TABLE IF NOT EXISTS visitors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cedula TEXT,
  nombre TEXT,
  empresa TEXT,
  visita_a TEXT,
  placa TEXT,
  motivo TEXT,
  induccion TEXT,
  carnet TEXT,
  hora_ingreso TEXT,
  hora_salida TEXT
);
`);
  return db;
};
