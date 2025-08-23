import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

const StatusBar: React.FC = () => {
  const currentTool = useSelector((state: RootState) => state.app.currentTool);
  const selectedElements = useSelector((state: RootState) => state.app.selectedElements);
  const zoom = useSelector((state: RootState) => state.app.zoom);
  const canvasElements = useSelector((state: RootState) => state.canvas.elements);

  const getToolDisplayName = (tool: string) => {
    const toolNames: { [key: string]: string } = {
      'select': 'Select',
      'point': 'Point',
      'line': 'Line',
      'curve': 'Curve',
      'arc': 'Arc',
      'elliptical-arc': 'Elliptical Arc',
      'union': 'Union',
      'piece-path': 'Piece Path',
      'seam-allowance': 'Seam Allowance',
    };
    return toolNames[tool] || tool;
  };

  return (
    <Box className="status-bar">
      <Typography variant="body2" component="span" sx={{ mr: 2 }}>
        Tool: {getToolDisplayName(currentTool)}
      </Typography>
      
      <Typography variant="body2" component="span" sx={{ mr: 2 }}>
        Elements: {canvasElements.length}
      </Typography>
      
      {selectedElements.length > 0 && (
        <Typography variant="body2" component="span" sx={{ mr: 2 }}>
          Selected: {selectedElements.length}
        </Typography>
      )}
      
      <Typography variant="body2" component="span" sx={{ mr: 2 }}>
        Zoom: {Math.round(zoom * 100)}%
      </Typography>
      
      <Box sx={{ flexGrow: 1 }} />
      
      <Typography variant="body2" component="span">
        Ready
      </Typography>
    </Box>
  );
};

export default StatusBar;