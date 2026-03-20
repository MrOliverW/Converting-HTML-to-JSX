import React from 'react';

const UserProfile = ({ name, email, photoUrl }) => {
  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      {/* In JSX, self-closing tags like <img> MUST end with a slash */}
      <img 
        src={photoUrl} 
        alt={`${name}'s Profile`} 
        className="photo" 
      />
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <a href={`mailto:${email}`}>Send Email</a>
    </div>
  );
};

export default UserProfile;