import React from 'react';

function UserInfo() {
  const userName = "John Doe";
  return (
    <div className="component-card">
      <p>Username: {userName}</p>
    </div>
  );
}

export default UserInfo;