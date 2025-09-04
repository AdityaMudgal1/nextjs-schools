// src/lib/db.js
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

// DB path set karo (db/schools.db file project root me banegi)
const dbDir = path.join(process.cwd(), "db");
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, "schools.db");
const db = new Database(dbPath);

// Agar "schools" table exist nahi hai to create kar do
db.prepare(`
  CREATE TABLE IF NOT EXISTS schools (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    contact TEXT,
    email_id TEXT,
    image TEXT
  )
`).run();

export default db;
