import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./Admission.css";

function Admission() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    mode: "",
    message: ""
  });

  useEffect(() => {
    // Fetch all course names
    axios.get("/courses/all")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/admissions/apply", formData);
      alert("Admission form submitted successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        mode: "",
        message: ""
      });
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Failed to submit. Please try again.");
    }
  };

  return (
    <div className="admission-container">
      <h2>Course Admission Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />

        <select name="course" value={formData.course} onChange={handleChange} required>
          <option value="">-- Select Course --</option>
          {courses.map(course => (
            <option key={course._id} value={course.name}>{course.name}</option>
          ))}
        </select>

        <select name="mode" value={formData.mode} onChange={handleChange} required>
          <option value="">-- Select Mode --</option>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        <button type="submit">Submit Admission</button>
      </form>
    </div>
  );
}

export default Admission;
