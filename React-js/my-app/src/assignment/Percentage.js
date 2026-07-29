import React from 'react';

const Percentage = () => {
  const result = [
    { name: 'A', marks: 450, total: 500 },
    { name: 'B', marks: 380, total: 500 },
    { name: 'C', marks: 250, total: 500 },
    { name: 'D', marks: 180, total: 500 }
  ];

  return (
    <div>
      <h2>Student Grade Report</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Marks Obtained</th>
            <th>Total Marks</th>
            <th>Percentage</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {result.map((student, index) => {
            const percentage = (student.marks / student.total) * 100;
            let grade = 'Fail';

            if (percentage >= 90) {
              grade = 'A+';
            } else if (percentage >= 75) {
              grade = 'A';
            } else if (percentage >= 60) {
              grade = 'B';
            } else if (percentage >= 40) {
              grade = 'C';
            }

            return (
              <tr key={index}>
                <td>{student.name}</td>
                <td>{student.marks}</td>
                <td>{student.total}</td>
                <td>{percentage.toFixed(2)}%</td>
                <td>{grade}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Percentage;