import React, { useState, useEffect } from 'react';

const Avatar = () => {
  const [profileImage, setProfileImage] = useState(null);

  // Load from localStorage on mount
  useEffect(() => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
      localStorage.setItem('profileImage', imageUrl);
    }
  };

  return (
    <>
      <label htmlFor="avatar-upload" className="avatar-wrapper">
        <img 
          src={profileImage || "https://via.placeholder.com/48/22c55e/ffffff?text=JD"} 
          alt="Profile avatar"
          className="avatar" 
        />
      </label>
      <input
        id="avatar-upload"
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        style={{ display: 'none' }}
      />
    </>
  );
};

export default Avatar;

