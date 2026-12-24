import React, { useState, useEffect } from "react";

export default function StudentForm({ onAdd, onUpdate, editingStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "React"
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    }
  }, []);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  function validateForm() {
    const nextErrors = {};
    if (formData.name.trim() === "") nextErrors.name = "Name is required";
    if (formData.email.trim() === "") nextErrors.email = "Email is required";
    setErrors(nextErrors);
    return Object.keys(errors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (editingStudent) {
      onUpdate(formData);
    } else {
      onAdd(formData);
    }

    setFormData({ name: "", email: "", course: "React" });
    setErrors({});
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Sam Wilson"
        />
        {errors.name && <small className="error">{errors.name}</small>}
      </label>

      <label>
        Email address
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="sam@example.com"
        />
        {errors.email && <small className="error">{errors.email}</small>}
      </label>

      <label>
        Course
        <select name="course" value={formData.course} onChange={handleChange}>
          <option>React</option>
          <option>UI/UX</option>
          <option>MERN</option>
        </select>
      </label>

      <button className="button button-primary" type="submit">
        {editingStudent ? "Save changes" : "Add student"}
      </button>
    </form>
  );
}