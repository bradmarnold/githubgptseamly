import React from 'react';
import './PatternCanvas.css';

const PatternCanvas: React.FC = () => {
  return (
    <div className="pattern-canvas">
      <div className="canvas-header">
        <h2>Pattern Design Canvas</h2>
        <div className="canvas-controls">
          <button className="btn btn-primary">New Pattern</button>
          <button className="btn btn-secondary">Load Pattern</button>
          <button className="btn btn-secondary">Save Pattern</button>
        </div>
      </div>
      <div className="canvas-area">
        <div className="canvas-placeholder">
          <p>Canvas area - Pattern design tools will be implemented here</p>
        </div>
      </div>
    </div>
  );
};

export default PatternCanvas;