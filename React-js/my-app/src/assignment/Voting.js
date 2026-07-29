import React from 'react';

const Voting = () => {
  const citizens = [
    { id: 1, name: 'Rahul', age: 18 },
    { id: 2, name: 'Priya', age: 15 },
    { id: 3, name: 'Rohan', age: 23 },
    { id: 4, name: 'Anita', age: 17 },
    { id: 5, name: 'Neha', age: 31 }
  ];

  const eligibleCount = citizens.filter(citizen => citizen.age >= 18).length;

  return (
    <div >
      <h2>Voting Eligibility Status</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {citizens.map(citizen => (
            <tr key={citizen.id}>
              <td>{citizen.name}</td>
              <td>{citizen.age}</td>
              <td>{citizen.age >= 18 ? 'Eligible' : 'Not Eligible'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Total Eligible Citizens: {eligibleCount}</h3>
    </div>
  );
};

export default Voting;