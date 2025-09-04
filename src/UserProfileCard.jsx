import React, { useState } from "react";
import "./UserProfileCard.css";

const UserProfileCard = ({ user, onSave, initialEditing = false }) => {
  const [isEditing, setIsEditing] = useState(initialEditing);
  const [editedUser, setEditedUser] = useState(user);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    onSave(editedUser);
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedUser((prevUser) => ({ ...prevUser, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditedUser((prevUser) => ({
        ...prevUser,
        avatar: URL.createObjectURL(file),
      }));
    }
  };

  return (
    <div className="card">
      <img src={editedUser.avatar} alt="User Avatar" className="avatar" />
      <div className="user-info">
        {isEditing ? (
          <>
            <input
              type="text"
              name="name"
              value={editedUser.name}
              onChange={handleChange}
            />
            <input
              type="number"
              name="age"
              value={editedUser.age}
              onChange={handleChange}
            />
            <input
              type="text"
              name="position"
              value={editedUser.position}
              onChange={handleChange}
            />
            <input
              type="text"
              name="location"
              value={editedUser.location}
              onChange={handleChange}
            />
            <input
              type="file"
              name="avatar"
              accept="image/*"
              onChange={handleImageChange}
            />
            <button onClick={handleSave}>Save</button>
          </>
        ) : (
          <>
            <h2>{editedUser.name}</h2>
            <p>Age: {editedUser.age}</p>
            <p>💼 Position: {editedUser.position}</p>
            <p>📍 Location: {editedUser.location}</p>
            <button onClick={handleEdit}> Edit</button>
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfileCard;
