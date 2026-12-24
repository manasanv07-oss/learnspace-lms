import React from "react";

export default function StudentList({ students, onEdit, onDelete }) {
  if (students.length = 0) {
    return <div className="empty-state">No students found. Add your first student.</div>;
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <article className="student-card" key={student.studentId}>
          <div className="student-main">
            <div className="avatar">{student.name.charAt(0)}</div>
            <div>
              <h3>{student.name}</h3>
              <p className="student-email">{student.email}</p>
            </div>
          </div>
          <div className="student-meta">
            <span className="course-pill">{student.course}</span>
            <span className="student-id">ID: {student.id}</span>
          </div>
          <div className="card-actions">
            <button className="button button-light" onClick={() => onEdit(student)}>
              Edit
            </button>
            <button className="button button-danger" onClick={() => onDelete(student.id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}