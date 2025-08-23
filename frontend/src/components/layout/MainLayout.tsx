import React, { useState } from 'react';
import { Box, AppBar } from '@mui/material';
import MenuBar from './MenuBar';
import Toolbar from './Toolbar';
import Canvas from '../canvas/Canvas';
import ToolOptionsPanel from './ToolOptionsPanel';
import HistoryPanel from './HistoryPanel';
import StatusBar from './StatusBar';
import MeasurementsWindow from '../measurements/MeasurementsWindow';

const MainLayout: React.FC = () => {
  const [measurementsOpen, setMeasurementsOpen] = useState(false);

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Title Bar */}
      <AppBar position="static" elevation={0} sx={{ height: '32px', minHeight: '32px' }}>
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          height: '32px',
          px: 1,
          fontSize: '13px',
          fontWeight: 500
        }}>
          Seamly2D Web - Pattern Designer
        </Box>
      </AppBar>

      {/* Menu Bar */}
      <MenuBar onMeasurementsOpen={() => setMeasurementsOpen(true)} />

      {/* Toolbar */}
      <Toolbar />

      {/* Main Content Area */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left Panel - Tool Options */}
        <Box sx={{ 
          width: '240px', 
          borderRight: '1px solid #ddd',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <ToolOptionsPanel />
        </Box>

        {/* Center - Canvas */}
        <Box sx={{ flex: 1, position: 'relative' }}>
          <Canvas />
        </Box>

        {/* Right Panel - History */}
        <Box sx={{ 
          width: '200px', 
          borderLeft: '1px solid #ddd',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <HistoryPanel />
        </Box>
      </Box>

      {/* Status Bar */}
      <StatusBar />

      {/* Measurements Window */}
      <MeasurementsWindow 
        open={measurementsOpen} 
        onClose={() => setMeasurementsOpen(false)} 
      />
    </Box>
  );
};

export default MainLayout;