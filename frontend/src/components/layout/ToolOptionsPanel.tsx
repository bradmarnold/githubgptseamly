import React from 'react';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

const ToolOptionsPanel: React.FC = () => {
  const currentTool = useSelector((state: RootState) => state.app.currentTool);

  const renderToolOptions = () => {
    switch (currentTool) {
      case 'point':
        return (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
              Point Options
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <label>
                <input type="text" placeholder="Point name" style={{ width: '100%', padding: '4px' }} />
              </label>
              <label>
                X: <input type="number" placeholder="0" style={{ width: '60px', padding: '2px' }} />
              </label>
              <label>
                Y: <input type="number" placeholder="0" style={{ width: '60px', padding: '2px' }} />
              </label>
            </Box>
          </Box>
        );

      case 'line':
        return (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
              Line Options
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <label>
                <input type="text" placeholder="Line name" style={{ width: '100%', padding: '4px' }} />
              </label>
              <label>
                Length: <input type="text" placeholder="10" style={{ width: '80px', padding: '2px' }} />
              </label>
              <label>
                Angle: <input type="text" placeholder="0" style={{ width: '80px', padding: '2px' }} />
              </label>
            </Box>
          </Box>
        );

      case 'curve':
        return (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
              Curve Options
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <label>
                <input type="text" placeholder="Curve name" style={{ width: '100%', padding: '4px' }} />
              </label>
              <label>
                <input type="checkbox" /> Smooth curve
              </label>
            </Box>
          </Box>
        );

      case 'arc':
        return (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
              Arc Options
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <label>
                <input type="text" placeholder="Arc name" style={{ width: '100%', padding: '4px' }} />
              </label>
              <label>
                Radius: <input type="text" placeholder="5" style={{ width: '80px', padding: '2px' }} />
              </label>
              <label>
                Start Angle: <input type="text" placeholder="0" style={{ width: '80px', padding: '2px' }} />
              </label>
              <label>
                End Angle: <input type="text" placeholder="90" style={{ width: '80px', padding: '2px' }} />
              </label>
            </Box>
          </Box>
        );

      case 'select':
        return (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 'bold' }}>
              Selection
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Click to select elements. Hold Ctrl to select multiple.
            </Typography>
          </Box>
        );

      default:
        return (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Select a tool to see options
            </Typography>
          </Box>
        );
    }
  };

  return (
    <Box className="panel">
      <Box className="panel-header">
        Tool Options
      </Box>
      <Box className="panel-content">
        {renderToolOptions()}
      </Box>
    </Box>
  );
};

export default ToolOptionsPanel;