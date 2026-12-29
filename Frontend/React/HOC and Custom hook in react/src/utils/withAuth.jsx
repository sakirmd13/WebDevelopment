import React from "react";

function withAuth(Component) {
  return function () {
    // let isLogdin = false;
    let isLogdin = true;
    if (isLogdin) {
      return <Component />;
    }
    return <p>Please login to access the dashboard</p>;
  };
}

export default withAuth;
