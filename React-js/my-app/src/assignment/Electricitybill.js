import React from 'react';

const Electricity = () => {
  const consumers = [
    { id: 1, name: 'Ram', units: 120 },
    { id: 2, name: 'Shyam', units: 280 },
    { id: 3, name: 'Rita', units: 450 },
    { id: 4, name: 'Mohan', units: 90 }
  ];

  return (
    <div>
      <h2>Electricity Bill </h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Units Consumed</th>
            <th>Total Bill</th>
          </tr>
        </thead>
        <tbody>
          {consumers.map(consumer => {
            let totalBill = 0;
            const units = consumer.units;

            if (units <= 100) {
              totalBill = units * 5;
            } else if (units <= 300) {
              totalBill = (100 * 5) + ((units - 100) * 7);
            } else {
              totalBill = (100 * 5) + (200 * 7) + ((units - 300) * 10);
            }

            return (
              <tr key={consumer.id}>
                <td>{consumer.name}</td>
                <td>{units}</td>
                <td>₹{totalBill}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Electricity;