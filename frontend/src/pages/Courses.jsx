import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import "./Courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("/courses/all")
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
      });
  }, []);

  return (
    <div className="courses-page">
      <div className="container">
      <h1>Courses Offered</h1>
      <div className="course-list">
        {courses.map((course) => (
          <div className="course-card" key={course._id}>
            <h2>{course.name}</h2>
            <p>{course.description}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Fee:</strong> ₹{course.fee}</p>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;
