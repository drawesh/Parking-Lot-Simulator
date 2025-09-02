export default function Logs({ logs, filter, setFilter }) {
  const filteredLogs = logs.filter(log => {
    const spaceMatch = !filter.space || log.space.toString().includes(filter.space);
    const startMatch = !filter.startDate || new Date(log.time) >= new Date(filter.startDate);
    const endMatch = !filter.endDate || new Date(log.time) <= new Date(filter.endDate);
    const vehicleMatch = !filter.vehicle || (log.vehicle && log.vehicle.toLowerCase().includes(filter.vehicle.toLowerCase()));
    return spaceMatch && startMatch && endMatch && vehicleMatch;
  });

  return (
    <div className="logs">
      <h3>Activity Logs</h3>
      <div className="filters">
        <label>
          Space:
          <input
            type="number"
            value={filter.space}
            onChange={(e) => setFilter({ ...filter, space: e.target.value })}
            placeholder="All"
          />
        </label>
        <label>
          Start Date:
          <input
            type="datetime-local"
            value={filter.startDate}
            onChange={(e) => setFilter({ ...filter, startDate: e.target.value })}
          />
        </label>
        <label>
          End Date:
          <input
            type="datetime-local"
            value={filter.endDate}
            onChange={(e) => setFilter({ ...filter, endDate: e.target.value })}
          />
        </label>
        <label>
          Vehicle:
          <input
            type="text"
            value={filter.vehicle}
            onChange={(e) => setFilter({ ...filter, vehicle: e.target.value })}
            placeholder="e.g., MH12AB1234"
          />
        </label>
      </div>
      <div className="logs-list">
        {filteredLogs.slice(-20).reverse().map(log => (
          <div key={log.id} className="log-entry">
            <span>{log.time}</span>
            <span>{log.action}</span>
            <span>Space {log.space}</span>
            {log.vehicle && <span>Vehicle {log.vehicle}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
