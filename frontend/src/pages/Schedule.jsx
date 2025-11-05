import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import "./Schedule.css";

function Schedule() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("/courses/all")
      .then((res) => {
        setCourses(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch courses:", err);
      });
  }, []);

  const handleEnroll = async (courseId) => {
    try {
      const userEmail = localStorage.getItem("userEmail"); // Ensure you save this on login
      if (!userEmail) return alert("Please log in to enroll");
      console.log("Enrolling with:", { courseId, email: userEmail });
      await axios.post("/enrollments", { courseId, email: userEmail });
      alert("Enrolled successfully!");
    } catch (err) {
      alert("Enrollment failed.");
      console.error(err);
    }
  };

  return (
    <div className="batch-schedule">
      <h1>Upcoming Batches</h1>
      <p className="batch-subtitle">
        Choose your preferred course and secure your spot!
      </p>

      <div className="batch-list">
        {courses.map((course, i) => (
          <div className="batch-card" key={i}>
            <h2>{course.name}</h2>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Mode:</strong> {course.mode}</p>
            <p><strong>Fees:</strong> ₹{course.fees}</p>
            <p><strong>Certification:</strong> {course.certification || "Yes"}</p>
            <button
              className="enroll-btn"
              onClick={() => handleEnroll(course._id)}
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;
