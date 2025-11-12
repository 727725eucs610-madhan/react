import React from 'react';

function UserProfile(props) {
  return (
    <div style={{ border: '1px solid gray', padding: '10px' }}>
      <h2>Name: {props.name}</h2>
      <p>Email: {props.email}</p>
    </div>
  );
}

export default UserProfile;
