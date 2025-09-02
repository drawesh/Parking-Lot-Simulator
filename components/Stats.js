export default function Stats({ total, occupied, available, hourlyRate, dailyIncome, averageTime }) {
  return (
    <div className="stats">
      <div className="stat">
        <h3>Total Spaces</h3>
        <p>{total}</p>
      </div>
      <div className="stat">
        <h3>Occupied</h3>
        <p>{occupied}</p>
      </div>
      <div className="stat">
        <h3>Available</h3>
        <p>{available}</p>
      </div>
      <div className="stat">
        <h3>Hourly Rate</h3>
        <p>${hourlyRate}</p>
      </div>
      <div className="stat">
        <h3>Avg Parking Time</h3>
        <p>{averageTime} min</p>
      </div>
      <div className="stat">
        <h3>Daily Income</h3>
        <p>${dailyIncome.toFixed(2)}</p>
      </div>
    </div>
  );
}
