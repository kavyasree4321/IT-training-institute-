import React from "react";
import "./Blog.css";

function Blog() {
  const blogs = [
    {
      title: "Why Learn Full Stack Development in 2025?",
      summary: "Explore the high demand for full stack developers and how mastering both frontend and backend can boost your career.",
      image: "/images/fullstack-blog.png",
      date: "July 15, 2025"
    },
    {
      title: "Top 5 Data Science Trends You Must Know",
      summary: "Stay ahead in the data world with these booming trends, tools, and job market insights.",
      image: "/images/data-science-blog.jpg",
      date: "July 10, 2025"
    },
    {
      title: "AWS vs Azure: Which Cloud Career Path to Choose?",
      summary: "A detailed comparison of two leading cloud platforms to guide your learning journey.",
      image: "/images/aws-vs-azure.jpg",
      date: "July 5, 2025"
    }
  ];

  return (
    <div className="blog-page">
      <h1>Tech Blog & Resources</h1>
      <div className="blog-list">
        {blogs.map((blog, i) => (
          <div className="blog-card" key={i}>
            <img src={blog.image} alt={blog.title} />
            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p>{blog.summary}</p>
              <span className="blog-date">{blog.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
