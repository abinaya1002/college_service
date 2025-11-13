import React, { useEffect, useState } from "react";
import api from "../api";
import "../App.css";

function CollegeList() {
  const [colleges, setColleges] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const response = await api.get("/college/");
      setColleges(response.data);
    } catch (err) {
      setError("⚠️ Unable to connect to backend. Check if Spring Boot is running!");
    }
  };

  return (
    <div className="container">
      <h1 className="title">College Management System</h1>
      {error && <p className="error">{error}</p>}
      <table className="college-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>College Name</th>
            <th>Location</th>
            <th>Dean</th>
            <th>Contact</th>
            <th>Email</th>
            <th>Accreditation</th>
          </tr>
        </thead>
        <tbody>
          {colleges.map((college) => (
            <tr key={college.collegeId}>
              <td>{college.collegeId}</td>
              <td>{college.collegeName}</td>
              <td>{college.location}</td>
              <td>{college.dean}</td>
              <td>{college.contactNumber}</td>
              <td>{college.email}</td>
              <td>{college.accreditation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CollegeList;
