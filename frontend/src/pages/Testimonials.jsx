import React from "react";
import "./Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      name: "Anjali Verma",
      course: "Full Stack Development",
      image: "/images/student1.jpg",
      feedback: "The trainers are very knowledgeable and the projects were real-world. I got placed within 2 months!"
    },
    {
      name: "Ravi Kumar",
      course: "Data Science",
      image: "/images/student2.jpg",
      feedback: "This course gave me confidence to switch careers. The mock interviews and placement support were excellent."
    },
    {
      name: "Sneha Iyer",
      course: "AWS DevOps",
      image: "/images/student3.jpg",
      feedback: "Loved the hands-on labs. The hybrid model was super convenient. I highly recommend this institute."
    }
  ];

  return (
    <div className="testimonials-page">
      <h1>What Our Students Say</h1>
      <div className="testimonials-list">
        {testimonials.map((student, i) => (
          <div className="testimonial-card" key={i}>
            <img src={student.image} alt={student.name} />
            <h3>{student.name}</h3>
            <p className="course">{student.course}</p>
            <p className="feedback">“{student.feedback}”</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Testimonials;
