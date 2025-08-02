import React from "react";

const Rewards = ({ rewards }) => {
  return (
    <div className="rewards-section">
      <h2>Unlocked Rewards</h2>
      <ul>
        {rewards.map((reward, index) => (
          <li key={index}>{reward}</li>
        ))}
      </ul>
    </div>
  );
};

export default Rewards;
