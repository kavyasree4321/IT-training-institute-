// import React from "react";
// import "./Home.css";

// function Home() {
//   return (
//     <div className="home">
//       {/* Banner Section */}
//       <section className="home-banner">
//         <h1> Welcome to Our IT Training Institute</h1>
//         <p>Learn top IT courses from industry experts and get job-ready.</p>
//         <button>Explore Courses</button>
//       </section>

//       {/* Highlights Section */}
//       <section className="home-highlights">
//         <div className="highlight">
//           <h3>100% Placement Support</h3>
//           <p>Get placed in top companies with our dedicated placement cell.</p>
//         </div>
//         <div className="highlight">
//           <h3>Expert Trainers</h3>
//           <p>Learn from professionals with 5+ years of real-world experience.</p>
//         </div>
//         <div className="highlight">
//           <h3>Live Projects</h3>
//           <p>Gain hands-on experience with real-time projects and tools.</p>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;

import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/schedule");
  };

  return (
    <div className="home">
      {/* Banner Section */}
      <section className="home-banner">
        <h1>Welcome to Our IT Training Institute</h1>
        <p>Learn top IT courses from industry experts and get job-ready.</p>
        <button onClick={handleExplore}>Explore Courses</button>
      </section>

      {/* Highlights Section */}
      <section className="home-highlights">
        <div className="highlight">
          <h3>100% Placement Support</h3>
          <p>Get placed in top companies with our dedicated placement cell.</p>
        </div>
        <div className="highlight">
          <h3>Expert Trainers</h3>
          <p>Learn from professionals with 5+ years of real-world experience.</p>
        </div>
        <div className="highlight">
          <h3>Live Projects</h3>
          <p>Gain hands-on experience with real-time projects and tools.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;