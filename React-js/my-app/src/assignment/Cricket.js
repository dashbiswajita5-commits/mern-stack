import React from 'react';

const Cricket = () => {
  const scores = [
    { player: 'Virat', runs: 183 },
    { player: 'Rohit', runs: 120 },
    { player: 'Gill', runs: 45 },
    { player: 'Hardik', runs: 65 },
    { player: 'Rahul', runs: 30 }
  ];

  return (
    <div>
      <h2>Cricket Performance</h2>
      <table>
        <thead>
          <tr>
            <th>Player</th>
            <th>Runs</th>
            <th>Milestone</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score, index) => {
            let milestone = 'Needs Improvement';
            if (score.runs >= 100) {
              milestone = 'Century';
            } else if (score.runs >= 50) {
              milestone = 'Half Century';
            } 


            return (
              <tr key={index}>
                <td>{score.player}</td>
                <td>{score.runs}</td>
                <td>{milestone}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Cricket;