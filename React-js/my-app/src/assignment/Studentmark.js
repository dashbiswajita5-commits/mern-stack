import React from 'react';

const Studentmark = () => {
  const students = [
    { id: 1, name: 'Rahul', marks: 78 },
    { id: 2, name: 'Priya', marks: 45 },
    { id: 3, name: 'Amit', marks: 91 },
    { id: 4, name: 'Riya', marks: 33 },
    { id: 5, name: 'Neha', marks: 67 }
  ];

  const totalPass = students.filter(student => student.marks >= 50).length;
  const totalFail = students.length - totalPass;

  return (
    <div>
      <h2>Student Marks Report</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.marks}</td>
              <td>{student.marks >= 50 ? 'Pass' : 'Fail'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <p><b>Total Pass:</b> {totalPass}</p>
        <p><b>Total Fail:</b> {totalFail}</p>
      </div>
    </div>
  );
};

export default Studentmark;