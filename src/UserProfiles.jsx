import React, { useState } from "react";
import UserProfileCard from "./UserProfileCard";
import "./UserProfileCard.css";

const UserProfiles = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      age: 30,
      position: "Software Engineer",
      location: "New York",
      avatar: "https://via.placeholder.com/120",
    },
  ]);

  const handleAddCard = () => {
    const newUser = {
      id: Date.now(),
      name: "",
      age: "",
      position: "",
      location: "",
      avatar: "https://via.placeholder.com/120",
    };
    setUsers([...users, newUser]);
  };

  const handleSaveUser = (updatedUser) => {
    setUsers(
      users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  return (
    <div>
      <button className="add-button" onClick={handleAddCard}>
        Add New Card
      </button>
      <div className="cards-container">
        {users.map((user) => (
          <UserProfileCard
            key={user.id}
            user={user}
            onSave={handleSaveUser}
            initialEditing={user.name === ""}
            style={{ zIndex: user.name === "" ? 20 : 1 }}
          />
        ))}
      </div>
    </div>
  );
};

export default UserProfiles;
