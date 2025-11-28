// src/App.js
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [departmentData, setDepartmentData] = useState(null);

  // Simulating static data fetch (like getStaticProps)
  useEffect(() => {
    const data = {
      name: "Computer Science and Engineering",
      contact: "cse@kluniversity.in | +91-1234567890",
      faculty: [
        {
          name: "Dr. Ravi Kumar",
          position: "Professor & HOD",
          email: "ravi.kumar@kluniversity.in",
        },
        {
          name: "Dr. Anjali Rao",
          position: "Associate Professor",
          email: "anjali.rao@kluniversity.in",
        },
        {
          name: "Mr. Manoj Sharma",
          position: "Assistant Professor",
          email: "manoj.sharma@kluniversity.in",
        },
      ],
    };

    setDepartmentData(data);
  }, []);

  if (!departmentData) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>{departmentData.name} Department</h1>
      <p>
        <strong>Contact:</strong> {departmentData.contact}
      </p>

      <h2>Faculty Members</h2>
      <ul>
        {departmentData.faculty.map((member, index) => (
          <li key={index} className="faculty-card">
            <h3>{member.name}</h3>
            <p>{member.position}</p>
            <p>Email: {member.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
