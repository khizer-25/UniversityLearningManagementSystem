const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
  path.join(__dirname, "../database/lms.db"),
  (err) => {
    if (err) console.error(err.message);
    else console.log("Connected to SQLite DB");
  }
);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);
   db.run(`
  CREATE TABLE IF NOT EXISTS teachers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    course TEXT
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    course TEXT,
    batch TEXT
  )
`);
  
});

const bcrypt = require("bcrypt");

// Create default admin if not exists
db.get("SELECT * FROM admins WHERE email = ?", ["admin@gmail.com"], async (err, row) => {
  if (!row) {
    const hashedPassword = await bcrypt.hash("123456", 10);

    db.run(
      "INSERT INTO admins (email, password) VALUES (?, ?)",
      ["admin@gmail.com", hashedPassword],
      (err) => {
        if (err) console.log(err.message);
        else console.log("Default admin created");
      }
    );
  }
});


// EXAMS TABLE
db.run(`
  CREATE TABLE IF NOT EXISTS exams (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    duration INTEGER,
    course TEXT,
    teacher_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// QUESTIONS TABLE
db.run(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    exam_id INTEGER,
    question TEXT,
    option1 TEXT,
    option2 TEXT,
    option3 TEXT,
    option4 TEXT,
    correctAnswer INTEGER,
    FOREIGN KEY (exam_id) REFERENCES exams(id)
  )
`);
  

db.run(`
  CREATE TABLE IF NOT EXISTS results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    exam_id INTEGER,
    score INTEGER,
    totalMarks INTEGER,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);
db.serialize(() => {

  // CREATE TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS assignments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      course TEXT,
      dueDate TEXT,
      totalMarks INTEGER,
      teacher_id INTEGER,
      file TEXT 
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS assignment_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      assignment_id INTEGER,
      student_id INTEGER,
      file TEXT,
      submittedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

});


module.exports = db;