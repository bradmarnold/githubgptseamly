import React from 'react';
import { Box, IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { 
  CropFree as SelectIcon,
  FiberManualRecord as PointIcon,
  Remove as LineIcon,
  Timeline as CurveIcon,
  RadioButtonUnchecked as ArcIcon,
  Grain as EllipticalArcIcon,
  CallMerge as UnionIcon,
  Route as PiecePathIcon,
  ContentCut as SeamAllowanceIcon,
} from '@mui/icons-material';
import type { RootState } from '../../store';
import { setCurrentTool } from '../../store/slices/appSlice';
import type { ToolType } from '../../types';

const Toolbar: React.FC = () => {
  const dispatch = useDispatch();
  const currentTool = useSelector((state: RootState) => state.app.currentTool);

  const tools = [
    { type: 'select' as ToolType, icon: SelectIcon, tooltip: 'Select (S)' },
    { type: 'point' as ToolType, icon: PointIcon, tooltip: 'Point (P)' },
    { type: 'line' as ToolType, icon: LineIcon, tooltip: 'Line (L)' },
    { type: 'curve' as ToolType, icon: CurveIcon, tooltip: 'Curve (C)' },
    { type: 'arc' as ToolType, icon: ArcIcon, tooltip: 'Arc (A)' },
    { type: 'elliptical-arc' as ToolType, icon: EllipticalArcIcon, tooltip: 'Elliptical Arc (E)' },
  ];

  const operations = [
    { type: 'union' as ToolType, icon: UnionIcon, tooltip: 'Union (U)' },
    { type: 'piece-path' as ToolType, icon: PiecePathIcon, tooltip: 'Piece Path' },
    { type: 'seam-allowance' as ToolType, icon: SeamAllowanceIcon, tooltip: 'Seam Allowance' },
  ];

  const handleToolSelect = (tool: ToolType) => {
    dispatch(setCurrentTool(tool));
  };

  return (
    <Box className="toolbar">
      {/* Drawing Tools */}
      <Box className="toolbar-group">
        {tools.map((tool) => {
          const IconComponent = tool.icon;
          return (
            <Tooltip key={tool.type} title={tool.tooltip} arrow>
              <IconButton
                size="small"
                onClick={() => handleToolSelect(tool.type)}
                sx={{
                  width: 28,
                  height: 28,
                  border: '1px solid #999',
                  borderRadius: '2px',
                  backgroundColor: currentTool === tool.type ? '#1976d2' : '#fff',
                  color: currentTool === tool.type ? '#fff' : '#333',
                  '&:hover': {
                    backgroundColor: currentTool === tool.type ? '#1565c0' : '#e6f3ff',
                    borderColor: '#1976d2',
                  },
                }}
              >
                <IconComponent sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          );
        })}
      </Box>

      {/* Operations */}
      <Box className="toolbar-group">
        {operations.map((operation) => {
          const IconComponent = operation.icon;
          return (
            <Tooltip key={operation.type} title={operation.tooltip} arrow>
              <IconButton
                size="small"
                onClick={() => handleToolSelect(operation.type)}
                sx={{
                  width: 28,
                  height: 28,
                  border: '1px solid #999',
                  borderRadius: '2px',
                  backgroundColor: currentTool === operation.type ? '#1976d2' : '#fff',
                  color: currentTool === operation.type ? '#fff' : '#333',
                  '&:hover': {
                    backgroundColor: currentTool === operation.type ? '#1565c0' : '#e6f3ff',
                    borderColor: '#1976d2',
                  },
                }}
              >
                <IconComponent sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          );
        })}
      </Box>
    </Box>
  );
};

export default Toolbar;