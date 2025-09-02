export default function SpeedControl({ speed, setSpeed }) {
  const speeds = [1, 2, 5, 10];

  return (
    <div className="speed-control">
      <label>Simulation Speed: </label>
      <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
        {speeds.map(s => (
          <option key={s} value={s}>{s}x</option>
        ))}
      </select>
    </div>
  );
}
