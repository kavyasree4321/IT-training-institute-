

import React, { useState } from "react";
import axios from "../api/axios"; // Adjust path if needed
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    message: "",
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
      await axios.post("/contact", formData); // Send data to backend
      alert("Thanks for contacting us!");
      setFormData({
        name: "",
        email: "",
        course: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleUndo = () => {
    const confirmClear = window.confirm("Clear all form details?");
    if (confirmClear) {
      setFormData({
        name: "",
        email: "",
        course: "",
        message: "",
      });
    }
  };

  return (
    <div className="contact-form-container">
      <h1>Contact Us</h1>
      <p>Have questions? We're here to help!</p>

      <form onSubmit={handleSubmit} className="contact-form">
        <label>Name:</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <label>Interested Course:</label>
        <select name="course" value={formData.course} onChange={handleChange}>
          <option value="">Select a course</option>
          <option value="Full Stack">Full Stack</option>
          <option value="Python">Python</option>
          <option value="DevOps">DevOps</option>
          <option value="Java">Java</option>
        </select>

        <label>Message:</label>
        <textarea
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Send Message</button>
        <button type="button" className="undo-btn" onClick={handleUndo}>
          Undo
        </button>
      </form>
    </div>
  );
}

export default Contact;
