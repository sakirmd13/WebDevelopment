import React from 'react'
import withAuth from '../../utils/withAuth';
function Profile1 ({name,role}) {
  return (
    <div>
      <h1>Profile with props</h1>
      <p>name: {name}</p>
      <p>role : {role}</p>

    </div>
  )
}
export const AuthProfile1 = withAuth(Profile1);


