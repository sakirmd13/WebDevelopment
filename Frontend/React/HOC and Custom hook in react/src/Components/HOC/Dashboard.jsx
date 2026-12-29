import React from "react";
import withAuth from "../../utils/withAuth";
function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}

export const AuthDashboard = withAuth(Dashboard);
