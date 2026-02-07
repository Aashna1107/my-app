function SourceBreakdown({ sources }) {
  return (
    <div className="card">
      <h3>Pollution Source Contribution</h3>
      {sources.map((s, i) => (
        <p key={i}>
          {s.name}: {s.value}%
        </p>
      ))}
    </div>
  );
}

export default SourceBreakdown;
