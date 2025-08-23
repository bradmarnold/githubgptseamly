import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, IconButton } from '@mui/material';
import { Undo as UndoIcon, Redo as RedoIcon } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { undo, redo } from '../../store/slices/historySlice';

const HistoryPanel: React.FC = () => {
  const dispatch = useDispatch();
  const { entries, currentIndex } = useSelector((state: RootState) => state.history);
  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < entries.length - 1;

  const handleUndo = () => {
    if (canUndo) {
      dispatch(undo());
    }
  };

  const handleRedo = () => {
    if (canRedo) {
      dispatch(redo());
    }
  };

  return (
    <Box className="panel">
      <Box className="panel-header" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>History</span>
        <Box>
          <IconButton 
            size="small" 
            onClick={handleUndo}
            disabled={!canUndo}
            sx={{ 
              width: 20, 
              height: 20, 
              mr: 0.5,
              '&:disabled': { opacity: 0.3 }
            }}
          >
            <UndoIcon sx={{ fontSize: 14 }} />
          </IconButton>
          <IconButton 
            size="small" 
            onClick={handleRedo}
            disabled={!canRedo}
            sx={{ 
              width: 20, 
              height: 20,
              '&:disabled': { opacity: 0.3 }
            }}
          >
            <RedoIcon sx={{ fontSize: 14 }} />
          </IconButton>
        </Box>
      </Box>
      <Box className="panel-content" sx={{ p: 0 }}>
        {entries.length === 0 ? (
          <Box sx={{ p: 1 }}>
            <Typography variant="body2" color="text.secondary">
              No actions yet
            </Typography>
          </Box>
        ) : (
          <List dense sx={{ p: 0 }}>
            {entries.map((entry, index) => (
              <ListItem 
                key={entry.id}
                sx={{ 
                  py: 0.25,
                  px: 1,
                  backgroundColor: index === currentIndex ? '#e3f2fd' : 'transparent',
                  opacity: index > currentIndex ? 0.5 : 1,
                  fontSize: '12px'
                }}
              >
                <ListItemText 
                  primary={entry.action}
                  secondary={new Date(entry.timestamp).toLocaleTimeString()}
                  primaryTypographyProps={{ fontSize: '12px' }}
                  secondaryTypographyProps={{ fontSize: '10px' }}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Box>
  );
};

export default HistoryPanel;