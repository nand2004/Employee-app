// src/components/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [editEmployeeId, setEditEmployeeId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    email: ""
  });

  // Fetch employees from API
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setEmployees(res.data))
      .catch(err => console.error(err));
  }, []);

  // Handle delete
  const handleDelete = (id) => {
    const filteredEmployees = employees.filter(emp => emp.id !== id);
    setEmployees(filteredEmployees);
  };

  // Handle edit click
  const handleEditClick = (employee) => {
    setEditEmployeeId(employee.id);
    setEditFormData({
      name: employee.name,
      email: employee.email
    });
  };

  // Handle input change for edit form
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle update submit
  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    const updatedEmployees = employees.map(emp =>
      emp.id === editEmployeeId ? { ...emp, ...editFormData } : emp
    );
    setEmployees(updatedEmployees);
    setEditEmployeeId(null); // close edit form
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Dashboard</h2>
      <table style={tableStyle}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              
              {/* Show either edit input or text */}
              <td>
                {editEmployeeId === emp.id ? (
                  <input
                    type="text"
                    name="name"
                    value={editFormData.name}
                    onChange={handleEditChange}
                  />
                ) : (
                  emp.name
                )}
              </td>

              <td>
                {editEmployeeId === emp.id ? (
                  <input
                    type="email"
                    name="email"
                    value={editFormData.email}
                    onChange={handleEditChange}
                  />
                ) : (
                  emp.email
                )}
              </td>

              <td>
                {editEmployeeId === emp.id ? (
                  <button onClick={handleUpdateSubmit} style={buttonStyle}>Save</button>
                ) : (
                  <>
                    <button onClick={() => handleEditClick(emp)} style={buttonStyle}>Update</button>
                    <button onClick={() => handleDelete(emp.id)} style={{ ...buttonStyle, backgroundColor: "red" }}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  border: "1px solid #ccc",
  marginTop: "20px"
};

const buttonStyle = {
  marginRight: "5px",
  padding: "5px 10px",
  backgroundColor: "#1976d2",
  color: "white",
  border: "none",
  cursor: "pointer"
};

export default Dashboard;
