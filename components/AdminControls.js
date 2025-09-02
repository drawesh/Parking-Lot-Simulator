export default function AdminControls({ hourlyRate, setHourlyRate, speed, setSpeed }) {
  return (
    <div className="admin-controls">
      <h3>Admin Controls</h3>
      <div>
        <label>Hourly Rate: </label>
        <input
          type="number"
          value={hourlyRate}
          onChange={(e) => setHourlyRate(Number(e.target.value))}
          min="1"
          max="100"
        />
      </div>
      <div>
        <label>Simulation Speed: </label>
        <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
          <option value={1}>1x</option>
          <option value={2}>2x</option>
          <option value={5}>5x</option>
          <option value={10}>10x</option>
        </select>
      </div>
    </div>
  );
}
