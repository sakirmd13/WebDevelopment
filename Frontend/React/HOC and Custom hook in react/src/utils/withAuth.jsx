import React from "react";

function withAuth(Component) {
  return function (props) {
    // let isLogdin = false;
    let isLogdin = true;
    if (isLogdin) {
      // without props
      // return <Component />;

      // With props using spread
      return <Component {...props} />;
    }
    return <p>Please login to access the dashboard</p>;
  };
}

export default withAuth;
