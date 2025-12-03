// src/components/EmployeeForm.jsx
import React, { useState } from "react";

function EmployeeForm() {
  const [employee, setEmployee] = useState({
    name: "",
    designation: "",
    location: "",
    salary: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setEmployee(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Employee Data:", employee);
    alert("Form submitted! (Check console for data)");
    setEmployee({ name: "", designation: "", location: "", salary: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Form</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <label>Name:</label>
        <input type="text" name="name" value={employee.name} onChange={handleChange} required />

        <label>Designation:</label>
        <input type="text" name="designation" value={employee.designation} onChange={handleChange} required />

        <label>Location:</label>
        <input type="text" name="location" value={employee.location} onChange={handleChange} required />

        <label>Salary:</label>
        <input type="number" name="salary" value={employee.salary} onChange={handleChange} required />

        <button type="submit" style={buttonStyle}>Submit</button>
      </form>
    </div>
  );
}

const formStyle = {
  display: "flex",
  flexDirection: "column",
  maxWidth: "400px",
  gap: "10px",
  marginTop: "15px"
};

const buttonStyle = {
  marginTop: "10px",
  padding: "10px",
  backgroundColor: "#1976d2",
  color: "white",
  border: "none",
  cursor: "pointer"
};

export default EmployeeForm;
