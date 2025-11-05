


import { useState } from "react";
import axios from "../api/axios";
import "./AddCourse.css";

function AddCourse() {
  const [course, setCourse] = useState({
    name: "",
    duration: "",
    mode: "Online",
    fees: "",
    prerequisites: "",
    curriculum: "",
    certification: "",
    demoLink: ""
  });

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/courses/add", course); // Or full URL if no baseURL
      alert("Course added successfully!");
    } catch (error) {
      console.error("Error adding course:", error);
    }
  };

  return (
    <div className="add-course-form">
        <div className="container">
      <h2>Add New Course</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Course Name" onChange={handleChange} required />
        <input type="text" name="duration" placeholder="Duration (e.g., 6 weeks)" onChange={handleChange} required />
        
        <select name="mode" onChange={handleChange} value={course.mode} required>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        <input type="number" name="fees" placeholder="Fees (in ₹)" onChange={handleChange} />
        <input type="text" name="prerequisites" placeholder="Prerequisites" onChange={handleChange} />
        <textarea name="curriculum" placeholder="Curriculum Overview" onChange={handleChange} rows="3" />
        <input type="text" name="certification" placeholder="Certification Details" onChange={handleChange} />
        <input type="url" name="demoLink" placeholder="Demo Class Link" onChange={handleChange} />

        <button type="submit">Add Course</button>
      </form>
      </div>
    </div>
  );
}

export default AddCourse;
