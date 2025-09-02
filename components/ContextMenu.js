// ContextMenu.js
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function ContextMenu({
  position,        // { x: number, y: number }
  onClose,
  onReserve,
  onForceOccupy,
  onForceVacate,
  isOccupied,
  isReserved,
}) {
  const menuRef = useRef(null);
  const [coords, setCoords] = useState({ left: position.x, top: position.y });

  // Measure and adjust after mount so we can do proper edge detection
  useEffect(() => {
    // add a tiny offset so the menu doesn't appear exactly under the cursor
    const baseLeft = position.x + 6;
    const baseTop = position.y + 6;

    // use requestAnimationFrame so the menu DOM is painted before measuring
    const raf = requestAnimationFrame(() => {
      const menuEl = menuRef.current;
      if (!menuEl) {
        setCoords({ left: baseLeft, top: baseTop });
        return;
      }

      const rect = menuEl.getBoundingClientRect();
      let left = baseLeft;
      let top = baseTop;
      const pad = 8; // gap from viewport edges

      if (left + rect.width > window.innerWidth) {
        left = Math.max(pad, window.innerWidth - rect.width - pad);
      }
      if (top + rect.height > window.innerHeight) {
        top = Math.max(pad, window.innerHeight - rect.height - pad);
      }

      setCoords({ left, top });
    });

    const handleCloseOnScrollResize = () => onClose(); // close if layout changes
    window.addEventListener('resize', handleCloseOnScrollResize);
    // listen to scroll in capture so scrolls inside transformed parents also trigger
    window.addEventListener('scroll', handleCloseOnScrollResize, true);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleCloseOnScrollResize);
      window.removeEventListener('scroll', handleCloseOnScrollResize, true);
    };
  }, [position, onClose]);

  // Close when clicking outside the menu (but not when clicking inside)
  useEffect(() => {
    const handleDocMouseDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleDocMouseDown);
    return () => document.removeEventListener('mousedown', handleDocMouseDown);
  }, [onClose]);

  const menu = (
    <div
      ref={menuRef}
      role="menu"
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'fixed',
        left: `${coords.left}px`,
        top: `${coords.top}px`,
        background: '#2563eb',
        color: 'white',
        padding: '8px',
        borderRadius: '8px',
        boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
        zIndex: 2147483647, // very high
        minWidth: '150px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
      }}
    >
      {!isReserved && (
        <button onClick={onReserve} style={buttonStyle}>Reserve</button>
      )}
      {!isOccupied && !isReserved && (
        <button onClick={onForceOccupy} style={buttonStyle}>Force Occupy</button>
      )}
      {isOccupied && !isReserved && (
        <button onClick={onForceVacate} style={buttonStyle}>Force Vacate</button>
      )}
    </div>
  );

  return createPortal(menu, document.body);
}

// small inline style for buttons
const buttonStyle = {
  background: 'transparent',
  color: 'white',
  border: 'none',
  textAlign: 'left',
  padding: '6px 8px',
  cursor: 'pointer',
  borderRadius: 4,
};
