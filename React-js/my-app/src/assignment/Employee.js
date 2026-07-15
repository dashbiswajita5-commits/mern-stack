import React from 'react';

const Employee = () => {
  const employees = [
    { id: 1, name: 'John', salary: 25000 },
    { id: 2, name: 'David', salary: 42000 },
    { id: 3, name: 'Sam', salary: 38000 },
    { id: 4, name: 'Alex', salary: 52000 }
  ];

  return (
    <div >
      <h2>Employee Salary Bonus</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Base Salary</th>
            <th>Bonus</th>
            <th>Total Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(employee => {
            const bonus = employee.salary > 40000 ? 5000 : 2000;
            const totalSalary = employee.salary + bonus;

            return (
              <tr key={employee.id}>
                <td>{employee.name}</td>
                <td>₹{employee.salary}</td>
                <td>₹{bonus}</td>
                <td>₹{totalSalary}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Employee;