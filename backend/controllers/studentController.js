const Student = require('../models/studentModel');
exports.getStudents = async (req, res) => res.json(await Student.find());
exports.addStudent = async (req, res) => res.json(await new Student(req.body).save());