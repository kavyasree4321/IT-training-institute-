import "./Placement.css";

function Placement() {
  const students = [
    { name: "Anjali Rao", course: "Full Stack", company: "Infosys" },
    { name: "Rahul Singh", course: "Data Science", company: "TCS" },
    { name: "Meera Das", course: "AWS DevOps", company: "Capgemini" }
  ];

  const companies = [
    { name: "Infosys", logo: "/images/infosys.png" },
    { name: "TCS", logo: "/images/tcs.png" },
    { name: "Wipro", logo: "/images/wipro.png" },
    { name: "Capgemini", logo: "/images/capgemini.png" },
    { name: "HCL", logo: "/images/hcl.png" }
  ];

  return (
    <div className="placement-container">
      <h1>Our Placement Support</h1>

      <section className="hiring-companies">
        <h2>Our Hiring Partners</h2>
        <div className="logos">
          {companies.map((company, index) => (
            <div key={index} className="logo-card">
              <img src={company.logo} alt={company.name} />
              <p>{company.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="placed-students">
        <h2>Recently Placed Students</h2>
        <ul>
          {students.map((s, i) => (
            <li key={i}>
              <strong>{s.name}</strong> – {s.course} → Placed at <em>{s.company}</em>
            </li>
          ))}
        </ul>
      </section>

      <section className="support-section">
        <h2>Resume & Interview Support</h2>
        <p>
          We provide personalized resume building sessions, mock interviews,
          LinkedIn profile optimization, and direct referral support to top companies.
        </p>
      </section>

      <section className="guarantee-section">
        <h2>Placement Guarantee</h2>
        <p>
          We ensure 100% placement support for eligible students who complete their training and meet the performance benchmarks.
        </p>
      </section>
    </div>
  );
}

export default Placement;
