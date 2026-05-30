const express = require("express");
const router = express.Router();

const { createExam,getStudentExams,submitExam,getExamById } = require("../controllers/examController");
const { verifyToken } = require("../middleware/authMiddleware");

// 🔒 Only teacher should access (you can extend later)
router.post("/create", verifyToken, createExam);
router.get("/student/exams", verifyToken, getStudentExams);
router.post("/submit", verifyToken, submitExam);
router.get("/student/exam/:id", verifyToken, getExamById);

module.exports = router;