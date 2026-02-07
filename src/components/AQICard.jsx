function AQICard({ aqi, category, location }) {
  return (
    <div className="card">
      <h3>Current AQI</h3>
      <h1>{aqi}</h1>
      <p>{category}</p>
      <small>{location}</small>
    </div>
  );
}

export default AQICard;

