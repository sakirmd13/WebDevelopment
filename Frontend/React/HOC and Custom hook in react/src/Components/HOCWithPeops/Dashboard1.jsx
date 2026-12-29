import React from "react";
import withAuth from "../../utils/withAuth";
function Dashboard1() {
  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}

export const AuthDashboard1 = withAuth(Dashboard1);
