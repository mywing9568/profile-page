import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "survey.db");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

declare global {
  var __surveyDb: Database.Database | undefined;
}

function createConnection() {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS responses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      satisfaction INTEGER NOT NULL,
      understanding INTEGER NOT NULL,
      applicability INTEGER NOT NULL,
      best_part TEXT,
      wanted_topic TEXT,
      name TEXT,
      organization TEXT,
      contact TEXT,
      email TEXT
    );
  `);
  return db;
}

export const db = globalThis.__surveyDb ?? createConnection();

if (process.env.NODE_ENV !== "production") {
  globalThis.__surveyDb = db;
}

export type ResponseRow = {
  id: number;
  created_at: string;
  satisfaction: number;
  understanding: number;
  applicability: number;
  best_part: string | null;
  wanted_topic: string | null;
  name: string | null;
  organization: string | null;
  contact: string | null;
  email: string | null;
};

export function insertResponse(input: {
  satisfaction: number;
  understanding: number;
  applicability: number;
  bestPart: string;
  wantedTopic: string;
  name: string;
  organization: string;
  contact: string;
  email: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO responses (
      created_at, satisfaction, understanding, applicability,
      best_part, wanted_topic, name, organization, contact, email
    ) VALUES (@created_at, @satisfaction, @understanding, @applicability,
      @best_part, @wanted_topic, @name, @organization, @contact, @email)
  `);
  stmt.run({
    created_at: new Date().toISOString(),
    satisfaction: input.satisfaction,
    understanding: input.understanding,
    applicability: input.applicability,
    best_part: input.bestPart || null,
    wanted_topic: input.wantedTopic || null,
    name: input.name || null,
    organization: input.organization || null,
    contact: input.contact || null,
    email: input.email || null,
  });
}

export function getAllResponses(): ResponseRow[] {
  return db
    .prepare("SELECT * FROM responses ORDER BY created_at DESC")
    .all() as ResponseRow[];
}
