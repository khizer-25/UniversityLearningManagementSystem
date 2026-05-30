const db = require("../config/db");


// 🔥 CREATE ASSIGNMENT (TEACHER)
exports.createAssignment = (req, res) => {
  const { title, description, dueDate, totalMarks } = req.body;
  const teacher_id = req.user.id;

  // ✅ Validate
  if (!title || !description || !dueDate || !totalMarks) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "PDF/DOC file required" });
  }

  const filePath = req.file.filename;

  // ✅ Get teacher course
  db.get(
    "SELECT course FROM teachers WHERE id = ?",
    [teacher_id],
    (err, teacher) => {
      if (err) return res.status(500).json({ error: err.message });

      if (!teacher) {
        return res.status(404).json({ message: "Teacher not found" });
      }

      // ✅ Insert assignment
      db.run(
        `INSERT INTO assignments 
        (title, description, course, dueDate, totalMarks, teacher_id, file)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          title,
          description,
          teacher.course,
          dueDate,
          totalMarks,
          teacher_id,
          filePath,
        ],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });

          res.json({
            message: "Assignment created successfully",
            id: this.lastID,
          });
        }
      );
    }
  );
};


// 🔥 GET ASSIGNMENTS (STUDENT - COURSE BASED)
exports.getStudentAssignments = (req, res) => {
  const student_id = req.user.id;

  db.get(
    "SELECT course FROM students WHERE id = ?",
    [student_id],
    (err, student) => {
      if (err) return res.status(500).json({ error: err.message });

      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      db.all(
        `
        SELECT 
          a.*,
          s.id as submitted
        FROM assignments a
        LEFT JOIN assignment_submissions s
          ON a.id = s.assignment_id AND s.student_id = ?
        WHERE LOWER(a.course) = LOWER(?)
        `,
        [student_id, student.course],
        (err, assignments) => {
          if (err) return res.status(500).json({ error: err.message });

          // ✅ Add full file URL
          const updatedAssignments = assignments.map((a) => ({
            ...a,
            file: `http://localhost:5000/uploads/${a.file}`,
          }));

          res.json(updatedAssignments);
        }
      );
    }
  );
};


// 🔥 SUBMIT ASSIGNMENT (STUDENT)
exports.submitAssignment = (req, res) => {
  const student_id = req.user.id;
  const { assignment_id } = req.body;

  if (!assignment_id) {
    return res.status(400).json({ message: "Assignment ID required" });
  }

  if (!req.file) {
    return res.status(400).json({ message: "File required" });
  }

  const filePath = req.file.filename;

  // ✅ Prevent duplicate submission
  db.get(
    "SELECT * FROM assignment_submissions WHERE assignment_id = ? AND student_id = ?",
    [assignment_id, student_id],
    (err, existing) => {
      if (err) return res.status(500).json({ error: err.message });

      if (existing) {
        return res.status(400).json({ message: "Already submitted" });
      }

      // ✅ Insert submission
      db.run(
        `INSERT INTO assignment_submissions 
        (assignment_id, student_id, file)
        VALUES (?, ?, ?)`,
        [assignment_id, student_id, filePath],
        function (err) {
          if (err) return res.status(500).json({ error: err.message });

          res.json({ message: "Assignment submitted successfully" });
        }
      );
    }
  );
};


// 🔥 GET SUBMISSIONS (TEACHER)
exports.getSubmissions = (req, res) => {
  const assignment_id = req.params.id;

  db.all(
    `
    SELECT s.*, st.name 
    FROM assignment_submissions s
    JOIN students st ON s.student_id = st.id
    WHERE s.assignment_id = ?
    `,
    [assignment_id],
    (err, data) => {
      if (err) return res.status(500).json({ error: err.message });

      // ✅ Add file URL
      const updated = data.map((s) => ({
        ...s,
        file: `http://localhost:5000/uploads/${s.file}`,
      }));

      res.json(updated);
    }
  );
};

exports.getTeacherAssignments = (req, res) => {
  const teacher_id = req.user.id;

  db.all(
    "SELECT * FROM assignments WHERE teacher_id = ?",
    [teacher_id],
    (err, data) => {
      if (err) return res.status(500).json({ error: err.message });

      const updated = data.map(a => ({
        ...a,
        file: `http://localhost:5000/uploads/${a.file}`
      }));

      res.json(updated);
    }
  );
};