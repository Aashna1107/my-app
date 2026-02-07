import SourceBreakdown from "../components/SourceBreakdown";
import { sources } from "../Data/DummyData";

function PolicyDashboard() {
  return (
    <div className="page">
      <h2>Policy Dashboard</h2>

      <SourceBreakdown sources={sources} />

      <div className="card">
        <h3>AI Recommendation</h3>
        <p>
          Restrict heavy traffic during peak hours and monitor biomass
          burning regions.
        </p>
      </div>
    </div>
  );
}

export default PolicyDashboard;
