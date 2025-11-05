import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">
      {/* Institute Intro */}
      <section className="about-intro">
        <h1>About Our Institute</h1>
        <p>
          We are a premier IT training institute committed to delivering high-quality education and skill development
          in modern technologies. Our programs are designed by experts to make you industry-ready.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission">
        <h2>Our Mission & Vision</h2>
        <p><strong>Mission:</strong> Empower individuals with cutting-edge tech skills through practical learning.</p>
        <p><strong>Vision:</strong> To become the most trusted and impactful IT learning platform globally.</p>
      </section>

      {/* Founders / Trainers */}
      <section className="about-trainers">
        <h2>Meet Our Experts</h2>
        <div className="trainer-card">
          <img src="/images/trainer1.jpg" alt="Trainer" />
          <h4>Rahul Mehta</h4>
          <p>Founder & Senior Trainer - Full Stack Developer with 10+ years of experience.</p>
        </div>
        <div className="trainer-card">
          <img src="/images/trainer2.jpg" alt="Trainer" />
          <h4>Sneha Kapoor</h4>
          <p>Data Science Mentor - Ex-Google, specializes in AI & Machine Learning.</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <h2>Why Choose Our Institute?</h2>
        <ul>
          <li>✔️ Industry-expert trainers</li>
          <li>✔️ Hands-on learning with live projects</li>
          <li>✔️ Affordable pricing and flexible batches</li>
          <li>✔️ Job placement support</li>
        </ul>
      </section>
    </div>
  );
}

export default About;
