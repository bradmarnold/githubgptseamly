import React from 'react';

/**
 * Toolbar component provides placeholder UI for drawing tools.
 */
function Toolbar() {
  return (
    <div style={{ display: 'flex', padding: '0.5rem', borderBottom: '1px solid #ccc', gap: '0.5rem' }}>
      {/* Placeholder buttons for drawing tools */}
      <button>Point</button>
      <button>Line</button>
      <button>Curve</button>
      <button>Arc</button>
      <button>Elliptical Arc</button>
    </div>
  );
}

export default Toolbar;
