import AQICard from "../components/AQICard";
import ForeCastCard from "../components/ForeCastCard";
import { aqiData, forecast } from "../Data/DummyData";

function CitizenDashboard() {
  return (
    <div className="page">
      <h2>Citizen Dashboard</h2>
      <div className="grid">
        <AQICard {...aqiData} />
        <ForeCastCard forecast={forecast} />
      </div>

      <div className="card">
        <h3>Safe Route Recommendation</h3>
        <p>Suggested route avoids high pollution zones.</p>
      </div>
    </div>
  );
}

export default CitizenDashboard;
