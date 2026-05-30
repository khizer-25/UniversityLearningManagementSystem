const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  createAssignment,
  getStudentAssignments,
  submitAssignment,
  getSubmissions,getTeacherAssignments
} = require("../controllers/assignmentController");

const { verifyToken } = require("../middleware/authMiddleware");

// teacher
router.post("/create", verifyToken, upload.single("file"), createAssignment);
router.get("/submissions/:id", verifyToken, getSubmissions);

// student
router.get("/student", verifyToken, getStudentAssignments);
router.post("/submit", verifyToken, upload.single("file"), submitAssignment);
router.get("/teacher", verifyToken, getTeacherAssignments);
module.exports = router;