import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    Roll_Number: "",
    Semester: "",
    CGPA: "",
    Phone_Number: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/students",
        formData
      );

      alert("Student Saved Successfully");

      setFormData({
        name: "",
        email: "",
        department: ""
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
        type="text"
        name="Roll_Number"
        placeholder="Enter Roll Number"
        value={formData.Roll_Number}
        onChange={handleChange}
        required
        />

        <input
        type="number"
        name="Semester"
        placeholder="Enter your Semester"
        value={formData.Semester}
        onChange={handleChange}
        required
        />

        <input
        type="number"
        name="CGPA"
        placeholder="Enter your CGPA"
        value={formData.CGPA}
        onChange={handleChange}
        required
        />

        <input
        type="tel"
        name="Phone_Number"
        placeholder="Enter your phone number"
        value={formData.Phone_Number}
        onChange={handleChange}
        required
        />

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;