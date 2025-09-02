// Map.js (only showing the updated/important parts)
import React, { useState } from 'react';
import ContextMenu from './ContextMenu';

export default function Map({
  occupancy,
  reserved,
  basementSpaces,
  groundSpaces,
  onToggle,
  onReserve,
  getSpaceCode,
}) {
  const [contextMenu, setContextMenu] = useState(null); // { x, y, index } or null

  const handleContextMenu = (event, index) => {
    event.preventDefault();
    // use clientX/clientY (viewport coords)
    setContextMenu({
      x: event.clientX,
      y: event.clientY,
      index,
    });
  };

  const handleCloseContext = () => setContextMenu(null);

  const handleReserve = () => {
    if (contextMenu) {
      onReserve(contextMenu.index);
      handleCloseContext();
    }
  };

  const handleForceOccupy = () => {
    if (contextMenu) {
      onToggle(contextMenu.index, true);
      handleCloseContext();
    }
  };

  const handleForceVacate = () => {
    if (contextMenu) {
      onToggle(contextMenu.index, false);
      handleCloseContext();
    }
  };

  return (
    <div className="map">
      {/* basement and ground rendering (unchanged) */}
      <div className="floor">
        <h2>Basement Floor (40 spaces)</h2>
        <div className="grid">
          {occupancy.slice(0, basementSpaces).map((occupied, index) => (
            <div
              key={index}
              className={reserved[index] ? 'space reserved' : occupied ? 'space occupied' : 'space available'}
              title={getSpaceCode(index)}
              onClick={() => onToggle(index)}
              onContextMenu={(e) => handleContextMenu(e, index)}
            >
              {getSpaceCode(index)}
            </div>
          ))}
        </div>
      </div>

      {/* ground floor... */}
      <div className="floor">
        <h2>Ground Floor (20 spaces)</h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
          {occupancy.slice(basementSpaces, basementSpaces + groundSpaces).map((occupied, idx) => {
            const realIndex = idx + basementSpaces;
            return (
              <div
                key={realIndex}
                className={reserved[realIndex] ? 'space reserved' : occupied ? 'space occupied' : 'space available'}
                title={getSpaceCode(realIndex)}
                onClick={() => onToggle(realIndex)}
                onContextMenu={(e) => handleContextMenu(e, realIndex)}
              >
                {getSpaceCode(realIndex)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Portalled Context Menu */}
      {contextMenu && (
        <ContextMenu
          position={{ x: contextMenu.x, y: contextMenu.y }}
          onClose={handleCloseContext}
          onReserve={handleReserve}
          onForceOccupy={handleForceOccupy}
          onForceVacate={handleForceVacate}
          isOccupied={occupancy[contextMenu.index]}
          isReserved={reserved[contextMenu.index]}
        />
      )}
    </div>
  );
}
