function ForecastCard({ forecast }) {
  return (
    <div className="card">
      <h3>72 Hour Forecast</h3>
      {forecast.map((item, index) => (
        <p key={index}>
          {item.day}: {item.value}
        </p>
      ))}
    </div>
  );
}

export default ForecastCard;
