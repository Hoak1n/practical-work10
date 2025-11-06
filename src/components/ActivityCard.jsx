import React from "react";

// Компонент ActivityCard приймає два пропси: activity (дані активності) та timeframe (часова рамка)
function ActivityCard({ activity, timeframe }) {
  const { title } = activity;
  const timeData = activity.timeframes[timeframe];

  // Якщо немає даних для вказаної часової рамки, повертаємо null
  if (!timeData) {
    return null;
  }

  const { current, previous } = timeData;

  // Логіка для тексту попереднього періоду
  let prevText = "Last Week";
  if (timeframe === "daily") {
    prevText = "Yesterday";
  }

  // Логіка для створення CSS класу на основі назви активності
  const cssClass = title.toLowerCase().replace(" ", "-");

  return (
    // Встановлюємо динамічний клас для фону картки
    <div className={`activity-card bg-card-${cssClass}`}>
      <div className="activity-card-content">
        <div className="activity-card-header">
          <h2>{title}</h2>
          <a href="#" aria-label={`More options for ${title}`}>
            •••
          </a>
        </div>
        <div className="activity-card-body">
          <p className="hours">
            {current}hr{current !== 1 ? "s" : ""}
          </p>
          <p className="previous">
            {prevText} - {previous}hr{previous !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ActivityCard;
