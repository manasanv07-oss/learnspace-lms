import React, { useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", course: "React" },
  { id: 2, name: "Diya Patel", email: "diya@example.com", course: "UI/UX" },
  { id: 3, name: "Kabir Khan", email: "kabir@example.com", course: "MERN" },
  { id: 4, name: "Meera Joshi", email: "meera@example.com", course: "React" }
];

export default function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = React.useState("");
  const [courseFilter, setCourseFilter] = React.useState("All");
  const [editingStudent, setEditingStudent] = React.useState(null);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students"));
    if (savedStudents) {
      setStudents(savedStudents);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(student));
  }, [students]);

  function addStudent(studentData) {
    const newStudent = { ...studentData, id: Date.now() };
    setStudents([...students, newStudent]);
  }

  function updateStudent(studentData) {
    const updated = students.map((student) =>
      student.id === editingStudent.id
        ? { ...studentData, id: student.id }
        : student
    );
    setStudents(updated);
    setEditingStudent(null);
  }

  function deleteStudent(id) {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  }

  const visibleStudents = students
    .filter((student) =>
      student.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(
      (student) => courseFilter === "All" || student.course === courseFilter
    );

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">LEARNING MANAGEMENT</p>
          <h1>Student Management System</h1>
          <p className="subtitle">Manage student records from one place.</p>
        </div>
        <div className="count-card">
          <strong>{students.length}</strong>
          <span>Total students</span>
        </div>
      </header>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">STUDENT RECORD</p>
            <h2>{editingStudent ? "Edit student" : "Add a student"}</h2>
          </div>
          {editingStudent && (
            <button className="button button-light" onClick={() => setEditingStudent(null)}>
              Cancel editing
            </button>
          )}
        </div>

        <StudentForm
          onAddStudent={addStudent}
          onUpdateStudent={updateStudent}
          editingStudent={editingStudent}
        />
      </section>

      <section className="directory">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DIRECTORY</p>
            <h2>All students</h2>
            <p className="muted">Search, filter, edit or delete student records.</p>
          </div>
          <div className="filters">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or email..."
            />
            <select
              value={courseFilter}
              onChange={(event) => setCourseFilter(event.target.value)}
            >
              <option value="All">All courses</option>
              <option value="React">React</option>
              <option value="UI/UX">UI/UX</option>
              <option value="MERN">MERN</option>
              <option value="Node.js">Node.js</option>
            </select>
          </div>
        </div>

        <StudentList
          students={visibleStudents}
          onEdit={setEditingStudent}
          onDelete={deleteStudent}
        />
      </section>
    </main>
  );
}