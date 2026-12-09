import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const defaultDbPath = path.resolve(process.cwd(), 'server', 'data', 'portfolio.db')
const dbPath = process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : defaultDbPath

fs.mkdirSync(path.dirname(dbPath), { recursive: true })

const db = new DatabaseSync(dbPath)

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`)

const insertStmt = db.prepare(
  'INSERT INTO messages (name, email, message) VALUES (?, ?, ?) RETURNING id, created_at',
)

const listStmt = db.prepare(
  'SELECT id, name, email, message, created_at FROM messages ORDER BY id DESC LIMIT 100',
)

export function saveMessage({ name, email, message }) {
  return insertStmt.get(name, email, message)
}

export function listMessages() {
  return listStmt.all()
}
