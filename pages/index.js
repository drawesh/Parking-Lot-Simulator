import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Map from '../components/Map';
import Stats from '../components/Stats';
import AdminControls from '../components/AdminControls';
import Logs from '../components/Logs';
import Footer from '../components/Footer';

const totalSpaces = 60;
const basementSpaces = 40;
const groundSpaces = 20;
const averageParkingTime = 70; // minutes

const getSpaceCode = (index) => {
  if (index < basementSpaces) {
    return `B${index + 1}`;
  } else {
    return `G${index - basementSpaces + 1}`;
  }
};

const generateRegNumber = () => {
  const states = ['MH', 'DL', 'KA', 'TN', 'GJ', 'RJ', 'UP', 'WB', 'HR', 'PB'];
  const state = states[Math.floor(Math.random() * states.length)];
  const district = Math.floor(Math.random() * 99).toString().padStart(2, '0');
  const series = String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const number = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
  return `${state}${district}${series}${number}`;
};

export default function Home() {
  const [occupancy, setOccupancy] = useState(Array(totalSpaces).fill(false));
  const [reserved, setReserved] = useState(Array(totalSpaces).fill(false));
  const [hourlyRate, setHourlyRate] = useState(5); // $5 per hour
  const [speed, setSpeed] = useState(1); // 1x, 2x, etc.
  const [logs, setLogs] = useState([]);
  const [vehicleCounter, setVehicleCounter] = useState(1);
  const [logsLoaded, setLogsLoaded] = useState(false);
  const [logFilter, setLogFilter] = useState({ space: '', startDate: '', endDate: '', vehicle: '' });

  useEffect(() => {
    setLogs([
      {
        id: 1,
        time: new Date().toLocaleString(),
        action: 'Entered',
        space: 'B1',
        vehicle: generateRegNumber()
      },
      {
        id: 2,
        time: new Date().toLocaleString(),
        action: 'Left',
        space: 'B2',
        vehicle: null
      }
    ]);
    setLogsLoaded(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOccupancy(prev => prev.map((occ, i) => {
        if (reserved[i]) return occ;
        const newOcc = Math.random() > 0.5;
        if (newOcc !== occ) {
          if (newOcc) {
            const vehicle = generateRegNumber();
            setLogs(prev => [...prev, {
              id: Date.now(),
              time: new Date().toLocaleString(),
              action: 'Entered',
              space: getSpaceCode(i),
              vehicle
            }]);
          } else {
            setLogs(prev => [...prev, {
              id: Date.now(),
              time: new Date().toLocaleString(),
              action: 'Left',
              space: getSpaceCode(i),
              vehicle: null
            }]);
          }
        }
        return newOcc;
      }));
    }, 60000 / speed); // 60 seconds

    return () => clearInterval(interval);
  }, [speed, reserved, vehicleCounter]);

  const occupied = occupancy.filter(Boolean).length;
  const available = totalSpaces - occupied;
  const dailyIncome = occupied * hourlyRate * (averageParkingTime / 60); // Based on average time

  const toggleSpace = (index, forceState) => {
    if (reserved[index]) {
      setReserved(prev => prev.map((r, i) => i === index ? false : r));
      setLogs(prev => [...prev, {
        id: Date.now(),
        time: new Date().toLocaleString(),
        action: 'Unreserved',
        space: getSpaceCode(index),
        vehicle: null
      }]);
    } else {
      setOccupancy(prev => prev.map((occ, i) => {
        if (i === index) {
          const newOcc = forceState !== undefined ? forceState : !occ;
          if (newOcc && !occ) {
            const vehicle = generateRegNumber();
            setLogs(prev => [...prev, {
              id: Date.now(),
              time: new Date().toLocaleString(),
              action: 'Entered',
              space: getSpaceCode(index),
              vehicle
            }]);
          } else if (!newOcc && occ) {
            setLogs(prev => [...prev, {
              id: Date.now(),
              time: new Date().toLocaleString(),
              action: 'Left',
              space: getSpaceCode(index),
              vehicle: null
            }]);
          }
          return newOcc;
        }
        return occ;
      }));
    }
  };

  const reserveSpace = (index) => {
    setReserved(prev => prev.map((r, i) => {
      if (i === index) {
        const newR = !r;
        setLogs(prev => [...prev, {
          id: Date.now(),
          time: new Date().toLocaleString(),
          action: newR ? 'Reserved' : 'Unreserved',
          space: getSpaceCode(index),
          vehicle: null
        }]);
        return newR;
      }
      return r;
    }));
  };

  return (
    <>
      <Header />
      <div className="dashboard">
        <div className="left-panel">
          <AdminControls hourlyRate={hourlyRate} setHourlyRate={setHourlyRate} speed={speed} setSpeed={setSpeed} />
          <Stats total={totalSpaces} occupied={occupied} available={available} hourlyRate={hourlyRate} dailyIncome={dailyIncome} averageTime={averageParkingTime} />
        </div>
        <div className="center-panel">
          <Map occupancy={occupancy} reserved={reserved} basementSpaces={basementSpaces} groundSpaces={groundSpaces} onToggle={toggleSpace} onReserve={reserveSpace} getSpaceCode={getSpaceCode} />
        </div>
        <div className="right-panel">
          {logsLoaded && <Logs logs={logs} filter={logFilter} setFilter={setLogFilter} />}
        </div>
      </div>
      <Footer />
    </>
  );
}
