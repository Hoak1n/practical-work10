import React from "react";
import userAvatar from "../assets/images/avatar_male.png";

// Компонент ProfileCard приймає два пропси:
function ProfileCard({ currentTimeframe, onTimeframeChange }) {
  // Допоміжна функція для обробки кліків
  const handleClick = (e, view) => {
    e.preventDefault();
    onTimeframeChange(view);
  };

  return (
    <div className="profile-card">
      {" "}
      <div className="profile-card-content">
        <img src={userAvatar} alt="User Avatar" className="profile-card-avatar" />
        <div className="profile-card-text">
          <p>Report for</p>
          <h1>Yehor Fesenko</h1>
        </div>
      </div>
      <nav className="profile-card-nav">
        <ul>
          <li>
            <a
              href="#"
              // Динамічно додаємо клас active
              className={currentTimeframe === "daily" ? "time-link active" : "time-link"}
              // Викликаємо handleClick при кліку
              onClick={(e) => handleClick(e, "daily")}
            >
              Daily
            </a>
          </li>
          <li>
            <a
              href="#"
              className={currentTimeframe === "weekly" ? "time-link active" : "time-link"}
              onClick={(e) => handleClick(e, "weekly")}
            >
              Weekly
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default ProfileCard;
