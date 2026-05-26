import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

// Types
import { Exam, StudentSession, UserAccount } from "./src/types";
import { mockExam, initialStudentSessions } from "./src/data/mockData";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// File-based database path
const DB_PATH = path.join(process.cwd(), "db.json");

// Default user accounts list
const DEFAULT_ACCOUNTS: UserAccount[] = [
  { username: "10199", password: "password", role: "admin", name: "Admin Controller" },
  { username: "10492", password: "password", role: "student", name: "Budi Santoso" },
  { username: "10493", password: "password", role: "student", name: "Siti Aminah" },
  { username: "10494", password: "password", role: "student", name: "Agus Pratama" },
  { username: "10495", password: "password", role: "student", name: "Dewi Kusuma" },
  { username: "10496", password: "password", role: "student", name: "Irvan Hakim" },
  { username: "10497", password: "password", role: "student", name: "Fanya Aliska" }
];

interface DatabaseSchema {
  exams: Exam[];
  studentSessions: StudentSession[];
  userAccounts: UserAccount[];
}

// Ensure database is initialized with seed data
function initializeDatabase(): DatabaseSchema {
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, "utf-8");
      const parsed = JSON.parse(data);
      if (parsed.exams && parsed.studentSessions && parsed.userAccounts) {
        return parsed as DatabaseSchema;
      }
    }
  } catch (err) {
    console.error("Failed to read database, resetting to default seed...", err);
  }

  const initialDb: DatabaseSchema = {
    exams: [mockExam],
    studentSessions: initialStudentSessions,
    userAccounts: DEFAULT_ACCOUNTS
  };

  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write initial seed file", err);
  }

  return initialDb;
}

// Route API: Load full database state
app.get("/api/database", (req, res) => {
  const db = initializeDatabase();
  res.json(db);
});

// Route API: Synchronize/update exams
app.post("/api/exams", (req, res) => {
  try {
    const { exams } = req.body;
    if (!Array.isArray(exams)) {
      return res.status(400).json({ error: "Invalid exams format. Must be an array." });
    }
    const db = initializeDatabase();
    db.exams = exams;
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
    res.json({ success: true, message: "Exams synchronized successfully." });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to update exams database." });
  }
});

// Route API: Synchronize/update student active sessions
app.post("/api/student-sessions", (req, res) => {
  try {
    const { studentSessions } = req.body;
    if (!Array.isArray(studentSessions)) {
      return res.status(400).json({ error: "Invalid student sessions format. Must be an array." });
    }
    const db = initializeDatabase();
    db.studentSessions = studentSessions;
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
    res.json({ success: true, message: "Student sessions updated and synchronized successfully." });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to update student sessions." });
  }
});

// Route API: Synchronize/update user login accounts list
app.post("/api/accounts", (req, res) => {
  try {
    const { userAccounts } = req.body;
    if (!Array.isArray(userAccounts)) {
      return res.status(400).json({ error: "Invalid accounts format. Must be an array." });
    }
    const db = initializeDatabase();
    db.userAccounts = userAccounts;
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
    res.json({ success: true, message: "User accounts catalog synchronized successfully." });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to edit user accounts roster." });
  }
});

// Route API: Hard reset database back to original baseline configuration
app.post("/api/reset", (req, res) => {
  try {
    const initialDb: DatabaseSchema = {
      exams: [mockExam],
      studentSessions: initialStudentSessions,
      userAccounts: DEFAULT_ACCOUNTS
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDb, null, 2), "utf-8");
    res.json({ success: true, message: "Database successfully reset to original seed data.", database: initialDb });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to reset database parameters." });
  }
});

// Server configuration & static routing
async function startServer() {
  // Setup Vite in Development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();
