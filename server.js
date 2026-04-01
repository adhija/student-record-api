const express = require("express");
const app = express();

app.use(express.json());

// Temporary in-memory student database
let students = [
  { id: 1, name: "Rahul", branch: "CSE", year: 2 },
  { id: 2, name: "Sneha", branch: "IT", year: 3 }
];

// GET /students → Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// GET /students/:id → Get specific student
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

// POST /students → Add new student
app.post("/students", (req, res) => {

  if (!req.body) {
    return res.status(400).json({
      message: "Request body missing"
    });
  }

  const { id, name, branch, year } = req.body;

  if (!id || !name || !branch || !year) {
    return res.status(400).json({
      message: "All fields required"
    });
  }

  students.push({ id, name, branch, year });

  res.status(201).json({
    message: "Student added successfully"
  });

});
// PATCH /students/:id → Update student
app.patch("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const { name, branch, year } = req.body;

  if (name) student.name = name;
  if (branch) student.branch = branch;
  if (year) student.year = year;

  res.json({
    message: "Student updated successfully",
    student
  });
});

// DELETE /students/:id → Delete student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  students.splice(index, 1);

  res.json({
    message: "Student deleted successfully",
    students
  });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});