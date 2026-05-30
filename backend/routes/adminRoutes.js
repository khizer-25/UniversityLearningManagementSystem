const express = require("express");
const router = express.Router();
const {
  createTeacher,
  createStudent,
  getAllTeachers,
  deleteTeacher,
  getAllStudents,     // ✅ ADD
  deleteStudent
} = require("../controllers/adminController");

const { verifyToken } = require("../middleware/authMiddleware");

// 🔒 Only logged-in users can access
router.post("/create-teacher", verifyToken, createTeacher);
router.post("/create-student", verifyToken, createStudent);
router.get("/teachers", verifyToken, getAllTeachers);
router.delete("/teacher/:id", verifyToken, deleteTeacher);
router.get("/students", verifyToken, getAllStudents);
router.delete("/student/:id", verifyToken, deleteStudent);


module.exports = router;