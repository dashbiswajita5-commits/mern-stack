import React from 'react';

const EvenNumbersChild = ({ numbers }) => {
  const evenNumbers = numbers.filter(num => num % 2 === 0);
  const count = evenNumbers.length;
  const sum = evenNumbers.reduce((acc, curr) => acc + curr, 0);

  return (
    <div >
      <h3>Even Numbers:</h3>
      <ul>
        {evenNumbers.map((num, index) => (
          <li key={index}>{num}</li>
        ))}
      </ul>
      <p><strong>Total Even Numbers:</strong> {count}</p>
      <p><strong>Sum:</strong> {sum}</p>
    </div>
  );
};

const Evenno = () => {
  const numbers =;

  return <EvenNumbersChild numbers={numbers} />;
};

export default Evenno;