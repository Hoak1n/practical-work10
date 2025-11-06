import { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import ActivityCard from "./components/ActivityCard";

// Імпортуємо дані
import activityData from "./data.json";

function App() {
  // Створюємо стани за допомогою useState
  const [timeframe, setTimeframe] = useState("daily");

  const [activities, setActivities] = useState(activityData);

  // Функція для зміни часових рамок
  const handleTimeframeChange = (newTimeframe) => {
    setTimeframe(newTimeframe);
  };

  return (
    <main>
      <div className="dashboard-grid">
        {" "}
        <ProfileCard currentTimeframe={timeframe} onTimeframeChange={handleTimeframeChange} />
        <div id="activity-grid" className="activity-grid-container">
          {activities.map((activity) => (
            <ActivityCard key={activity.title} activity={activity} timeframe={timeframe} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;
