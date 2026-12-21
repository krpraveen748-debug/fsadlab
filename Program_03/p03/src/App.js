import React from "react";
import "./App.css";


const data = {
  name: "Kiran Rao",
  address: "Jayanagar",
  phone: "+91 98450 11223",
  email: "kiran@mail.com",
  education: [
    { id: 1, name: "BMSCE", place: "BLR", degree: "MCA", grade: "86.50%" },
    { id: 2, name: "MSRIT", place: "BLR", degree: "BCA", grade: "80.10%" },
    { id: 3, name: "NPS", place: "BLR", degree: "12th", grade: "78.00%" },
    { id: 4, name: "NPS", place: "BLR", degree: "10th", grade: "82.40%" }
  ]
};

// Functional component
function ResumeHeader(props) {
  return <h1>{props.name}</h1>;
}

// Functional component
function Education(props) {
  return (
    <table>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Place</th>
        <th>Education</th>
        <th>Grade</th>
      </tr>

      {props.education.map((e) => (
        <tr>
          <td>{e.id}</td>
          <td>{e.name}</td>
          <td>{e.place}</td>
          <td>{e.degree}</td>
          <td>{e.grade}</td>
        </tr>
      ))}
    </table>
  );
}

// Class component
class Resume extends React.Component {
  render() {
    return (
      <div className="resume">
        <ResumeHeader name="Resume Details" />

        <div className="info">
          <p><b>Name:</b> {data.name}</p>
          <p><b>Address:</b> {data.address}</p>
          <p><b>Phone No:</b> {data.phone}</p>
          <p><b>Email id:</b> {data.email}</p>
        </div>

        <Education education={data.education} />
      </div>
    );
  }
}

export default Resume;

