const db = require("../config/db");

// 🔥 CREATE EXAM
exports.createExam = (req, res) => {
  const { title, description, duration, questions } = req.body;
  const teacher_id = req.user.id;

  if (!title || !Array.isArray(questions) || questions.length === 0) {
  return res.status(400).json({ message: "All fields are required" });
}
  // ✅ Validate questions
  for (let q of questions) {
    if (
      !q.question ||
      !q.options ||
      q.options.length !== 4 ||
      q.correctAnswer === undefined
    ) {
      return res.status(400).json({ message: "Invalid question format" });
    }
  }

  db.get(
    "SELECT course FROM teachers WHERE id = ?",
    [teacher_id],
    (err, teacher) => {
      if (err) return res.status(500).json({ error: err.message });

      if (!teacher) {
        return res.status(404).json({ message: "Teacher not found" });
      }

      const course = teacher.course;

      db.run(
        `INSERT INTO exams (title, description, duration, course, teacher_id)
         VALUES (?, ?, ?, ?, ?)`,
        [title, description, duration, course, teacher_id],
        function (err) {
          if (err) {
            return res.status(500).json({
              message: "Failed to create exam",
              error: err.message,
            });
          }

          const examId = this.lastID;

          const stmt = db.prepare(`
            INSERT INTO questions 
            (exam_id, question, option1, option2, option3, option4, correctAnswer)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `);

          questions.forEach((q) => {
            stmt.run([
              examId,
              q.question,
              q.options[0],
              q.options[1],
              q.options[2],
              q.options[3],
              q.correctAnswer,
            ]);
          });

          stmt.finalize();

          res.json({ message: "Exam created successfully" });
        }
      );
    }
  );
};

exports.getStudentExams = (req, res) => {
  const studentId = req.user.id;

  db.get(
    "SELECT course FROM students WHERE id = ?",
    [studentId],
    (err, student) => {
      if (err) return res.status(500).json({ error: err.message });

      if (!student) {
        return res.status(404).json({
          message: "Student not found. Use student login."
        });
      }

      db.all(
        `
        SELECT 
          e.id,
          e.title,
          e.course,
          e.duration,
          t.name as instructor,
          COUNT(q.id) as total_questions,
          r.score,
          r.totalMarks,
          CASE 
            WHEN r.score IS NULL THEN 'not_attempted'
            ELSE 'attempted'
          END as status
        FROM exams e
        LEFT JOIN teachers t ON e.teacher_id = t.id
        LEFT JOIN questions q ON e.id = q.exam_id
        LEFT JOIN results r 
          ON e.id = r.exam_id AND r.student_id = ?
        WHERE LOWER(e.course) = LOWER(?)
        GROUP BY e.id
        `,
        [studentId, student.course],
        (err, exams) => {
          if (err) return res.status(500).json({ error: err.message });

          res.json(exams);
        }
      );
    }
  );
};

// 🔥 SUBMIT EXAM
exports.submitExam = (req, res) => {
  const student_id = req.user.id;
  const { exam_id, answers } = req.body;

  if (!exam_id || !answers) {
    return res.status(400).json({ message: "Invalid data" });
  }

  // Step 1: get correct answers
  db.all(
    "SELECT id, correctAnswer FROM questions WHERE exam_id = ?",
    [exam_id],
    (err, questions) => {
      if (err) return res.status(500).json({ error: err.message });

      let score = 0;

      questions.forEach((q, index) => {
        if (answers[index] === q.correctAnswer) {
          score += 1;
        }
      });

      const totalMarks = questions.length;

      // ✅ Prevent duplicate submission
      db.get(
        "SELECT * FROM results WHERE student_id = ? AND exam_id = ?",
        [student_id, exam_id],
        (err, existing) => {
          if (existing) {
            return res.status(400).json({ message: "Exam already submitted" });
          }

          db.run(
            `INSERT INTO results (student_id, exam_id, score, totalMarks)
             VALUES (?, ?, ?, ?)`,
            [student_id, exam_id, score, totalMarks],
            function (err) {
              if (err) return res.status(500).json({ error: err.message });

              res.json({
                message: "Exam submitted",
                score,
                totalMarks,
              });
            }
          );
        }
      );
    }
  );
};


// GET EXAM QUESTIONS
exports.getExamById = (req, res) => {
  const examId = req.params.id;

  db.all(
    `SELECT id, question, option1, option2, option3, option4 
     FROM questions WHERE exam_id = ?`,
    [examId],
    (err, questions) => {
      if (err) return res.status(500).json({ error: err.message });

      db.get(
        `SELECT id, title, course, duration FROM exams WHERE id = ?`,
        [examId],
        (err, exam) => {
          if (err) return res.status(500).json({ error: err.message });

          res.json({
            ...exam,
            questions: questions.map(q => ({
              id: q.id,
              question: q.question,
              options: [q.option1, q.option2, q.option3, q.option4]
            }))
          });
        }
      );
    }
  );
};