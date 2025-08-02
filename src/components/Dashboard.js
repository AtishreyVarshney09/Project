import React, { useEffect, useState } from "react";
import rewardsData from "../data/userData.json";
import Rewards from "./Rewards";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    setUser(rewardsData);
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Welcome, {user.name}</h1>
      <p><strong>Referral Code:</strong> {user.referralCode}</p>
      <p><strong>Total Donations Raised:</strong> ₹{user.totalDonations}</p>

      <Rewards rewards={user.rewards || []} />

      <div className="dashboard-links">
        <Link to="/leaderboard">View Leaderboard</Link>
      </div>
    </div>
  );
};

export default Dashboard;
