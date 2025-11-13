import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CollegeList from "./Components/CollegeList";
import CollegeForm from "./Components/CollegeForm";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="navbar">
        <Link to="/">🏫 Colleges</Link>
        <Link to="/add">➕ Add College</Link>
      </div>

      <Routes>
        <Route path="/" element={<CollegeList />} />
        <Route path="/add" element={<CollegeForm />} />
      </Routes>
    </Router>
  );
}

export default App;
