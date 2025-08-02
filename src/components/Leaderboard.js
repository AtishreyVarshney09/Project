import React from "react";

const dummyLeaderboard = [
  { name: "Atishrey", amount: 7200 },
  { name: "Yuvraj", amount: 6500 },
  { name: "Rohit", amount: 5000 },
];

const Leaderboard = () => {
  return (
    <div className="leaderboard-container">
      <h2>Leaderboard</h2>
      <table>
        <thead>
          <tr>
            <th>Intern</th>
            <th>Total Donations</th>
          </tr>
        </thead>
        <tbody>
          {dummyLeaderboard.map((entry, index) => (
            <tr key={index}>
              <td>{entry.name}</td>
              <td>₹{entry.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaderboard;
