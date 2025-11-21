import React, { useState, useEffect } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api/patients/";

function App() {
  const [patients, setPatients] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  // Patient form state
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    gender: "M",
    dob: "",
    address: "",
    phone: "",
    email: "",
  });

  // Load patients
  useEffect(() => {
    loadPatients();
  }, [refreshKey]);

  const loadPatients = async () => {
    const res = await axios.get(API);
    setPatients(res.data);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, form);
    
    // Clear form
    setForm({
      first_name: "",
      last_name: "",
      gender: "M",
      dob: "",
      address: "",
      phone: "",
      email: "",
    });

    setRefreshKey(refreshKey + 1);
  };

  // Delete patient
  const handleDelete = async (id) => {
    await axios.delete(`${API}${id}/`);
    setRefreshKey(refreshKey + 1);
  };

  // Form field update
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto" }}>
      <h1>Patient Management</h1>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "20px",
          border: "1px solid #ccc",
          marginBottom: "20px",
        }}
      >
        <h2>Add Patient</h2>

        <input
          name="first_name"
          placeholder="First Name"
          value={form.first_name}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="last_name"
          placeholder="Last Name"
          value={form.last_name}
          onChange={handleChange}
          required
        />
        <br />

        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="M">Male</option>
          <option value="F">Female</option>
          <option value="O">Other</option>
        </select>
        <br />

        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
          required
        />
        <br />

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        ></textarea>
        <br />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <br />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />

        <button type="submit">Save</button>
      </form>

      {/* Patient List Section */}
      <h2>Patients List</h2>
      
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.first_name} {p.last_name}</td>
              <td>{p.gender}</td>
              <td>{p.dob}</td>
              <td>{p.phone}</td>
              <td>{p.email}</td>
              <td>
                <button onClick={() => handleDelete(p.id)}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
