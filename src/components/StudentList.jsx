import React from "react";
import "./StudentList.css"; // Optional for styling

const students = [
  { name: "Alice", marks: 45 },
  { name: "Bob", marks: 75 },
  { name: "Charlie", marks: 55 },
  { name: "David", marks: 30 },
];

const StudentList = () => {
  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student, index) => (
          <li
            key={index}
            style={{
              color: student.marks > 50 ? "green" : "red",
              fontWeight: student.marks > 50 ? "bold" : "normal",
            }}
          >
            {student.name} - {student.marks}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
