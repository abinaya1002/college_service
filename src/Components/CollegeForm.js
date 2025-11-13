import React, { useState } from "react";
import api from "../api";
import "../App.css";

function CollegeForm() {
  const [college, setCollege] = useState({
    collegeName: "",
    location: "",
    dean: "",
    contactNumber: "",
    email: "",
    accreditation: "",
  });

  const handleChange = (e) => {
    setCollege({ ...college, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/college/", college);
      alert("✅ College Added Successfully!");
      setCollege({
        collegeName: "",
        location: "",
        dean: "",
        contactNumber: "",
        email: "",
        accreditation: "",
      });
    } catch (err) {
      alert("❌ Failed to add college. Check your backend.");
    }
  };

  return (
    <div className="form-container">
      <h2>Add College</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="collegeName"
          placeholder="College Name"
          value={college.collegeName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={college.location}
          onChange={handleChange}
        />
        <input
          type="text"
          name="dean"
          placeholder="Dean"
          value={college.dean}
          onChange={handleChange}
        />
        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          value={college.contactNumber}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={college.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="accreditation"
          placeholder="Accreditation"
          value={college.accreditation}
          onChange={handleChange}
        />
        <button type="submit">Save College</button>
      </form>
    </div>
  );
}

export default CollegeForm;
