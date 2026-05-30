const db = require("../config/db");
const bcrypt = require("bcrypt");

// Create Teacher
exports.createTeacher = async (req, res) => {
  const { name, email, password, course } = req.body;

  if (!name || !email || !password || !course) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO teachers (name, email, password, course) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, course],
      function (err) {
        if (err) {
          // 🔥 HANDLE DUPLICATE EMAIL
          if (err.message.includes("UNIQUE constraint failed")) {
            return res.status(400).json({
              message: "Teacher with this email already exists",
            });
          }

          // 🔥 HANDLE OTHER DB ERRORS
          return res.status(500).json({
            message: "Database error",
            error: err.message,
          });
        }

        res.json({ message: "Teacher created successfully" });
      }
    );
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};

exports.createStudent = async (req, res) => {
  const { name, email, password, course, batch } = req.body;

  // 🔍 Validate fields
  if (!name || !email || !password || !course || !batch) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO students (name, email, password, course, batch) VALUES (?, ?, ?, ?, ?)",
      [name, email, hashedPassword, course, batch],
      function (err) {
        if (err) {

          // 🔥 Duplicate email error
          if (err.message.includes("UNIQUE constraint failed")) {
            return res.status(400).json({
              message: "Student with this email already exists",
            });
          }

          // 🔥 Other DB errors
          return res.status(500).json({
            message: "Database error",
            error: err.message,
          });
        }

        res.json({ message: "Student created successfully" });
      }
    );
  } catch (error) {
    // 🔥 Unexpected error (hashing, etc.)
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};


exports.getAllTeachers = (req, res) => {
  const query = `
    SELECT 
      t.id,
      t.name,
      t.email,
      t.course,
      COUNT(s.id) as students
    FROM teachers t
    LEFT JOIN students s ON t.course = s.course
    GROUP BY t.id
  `;

  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(rows);
  });
};

exports.deleteTeacher = (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM teachers WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });

    res.json({ message: "Teacher deleted successfully" });
  });
};

exports.getAllStudents = (req, res) => {
  const query = `
    SELECT 
      id,
      name,
      email,
      course,
      batch
    FROM students
  `;

  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json(rows);
  });
};

exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM students WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Student deleted successfully" });
  });
};