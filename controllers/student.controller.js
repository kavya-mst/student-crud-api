const Student = require("../models/student.model");
const createStudent = async (req, res) => {
  const student = await Student.create(req.body);

  res.status(201).json(student);
};
const getStudents = async (req, res) => {
  const students = await Student.find();

  res.json(students);
};
const getStudentById = async (req, res) => {
  const student = await Student.findById(req.params.id);

  res.json(student);
};
const updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(student);
};
const deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);

  res.json({
    message: "Deleted Successfully",
  });
};
module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};