import React from 'react';

interface SidePanelProps {
  position?: 'left' | 'right';
  children?: React.ReactNode;
}

/**
 * SidePanel component renders a collapsible panel on either side of the application.
 */
function SidePanel({ position = 'left', children }: SidePanelProps) {
  const style: React.CSSProperties = {
    width: '200px',
    padding: '0.5rem',
    borderRight: position === 'left' ? '1px solid #ccc' : undefined,
    borderLeft: position === 'right' ? '1px solid #ccc' : undefined,
    overflowY: 'auto',
  };
  return <div style={style}>{children || <p>Side panel content goes here.</p>}</div>;
}

export default SidePanel;
