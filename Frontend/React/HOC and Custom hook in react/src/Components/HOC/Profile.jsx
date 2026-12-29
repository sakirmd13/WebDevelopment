import React from 'react'
import withAuth from '../../utils/withAuth';
function Profile () {
  return (
    <div>
      <h1>Profile</h1>
    </div>
  )
}
export const AuthProfile = withAuth(Profile);


