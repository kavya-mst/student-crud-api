const express = require("express");
const router = express.Router();

const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/student.controller");

// Create
router.post("/", createStudent);

// Get All
router.get("/", getStudents);

// Get By Id
router.get("/:id", getStudentById);

// Update
router.put("/:id", updateStudent);

// Delete
router.delete("/:id", deleteStudent);

module.exports = router;