import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    year: '',
    mobile: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://15.206.160.243:8080/api/alumni", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.text();
      alert(result);
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Error submitting form.");
    }
  };

  return (
    <div className="App" style={{ padding: '1rem', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Welcome to RV Alumni</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Year of Pass Out:</label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            min="1950"
            max="2025"
            required
          />
        </div>

        <div>
          <label>Mobile Number:</label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            pattern="[0-9]{10}"
            required
          />
        </div>

        <button type="submit" style={{ marginTop: '1rem' }}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;