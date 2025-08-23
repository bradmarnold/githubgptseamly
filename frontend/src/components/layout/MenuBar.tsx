import React from 'react';
import { Box, Menu, MenuItem } from '@mui/material';

interface MenuBarProps {
  onMeasurementsOpen: () => void;
}

const MenuBar: React.FC<MenuBarProps> = ({ onMeasurementsOpen }) => {
  const [anchorEl, setAnchorEl] = React.useState<{ [key: string]: HTMLElement | null }>({});

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, menuName: string) => {
    setAnchorEl(prev => ({ ...prev, [menuName]: event.currentTarget }));
  };

  const handleMenuClose = (menuName: string) => {
    setAnchorEl(prev => ({ ...prev, [menuName]: null }));
  };

  const menuItems = [
    {
      name: 'File',
      items: [
        { label: 'New Pattern', action: () => console.log('New Pattern') },
        { label: 'Open Pattern...', action: () => console.log('Open Pattern') },
        { label: 'Save Pattern', action: () => console.log('Save Pattern') },
        { label: 'Save Pattern As...', action: () => console.log('Save Pattern As') },
        { label: '-' },
        { label: 'Export to SVG...', action: () => console.log('Export SVG') },
        { label: 'Export to PDF...', action: () => console.log('Export PDF') },
        { label: '-' },
        { label: 'Print...', action: () => console.log('Print') },
      ]
    },
    {
      name: 'Edit',
      items: [
        { label: 'Undo', action: () => console.log('Undo') },
        { label: 'Redo', action: () => console.log('Redo') },
        { label: '-' },
        { label: 'Cut', action: () => console.log('Cut') },
        { label: 'Copy', action: () => console.log('Copy') },
        { label: 'Paste', action: () => console.log('Paste') },
        { label: 'Delete', action: () => console.log('Delete') },
      ]
    },
    {
      name: 'View',
      items: [
        { label: 'Zoom In', action: () => console.log('Zoom In') },
        { label: 'Zoom Out', action: () => console.log('Zoom Out') },
        { label: 'Zoom to Fit', action: () => console.log('Zoom to Fit') },
        { label: 'Reset View', action: () => console.log('Reset View') },
        { label: '-' },
        { label: 'Show Grid', action: () => console.log('Show Grid') },
        { label: 'Snap to Grid', action: () => console.log('Snap to Grid') },
      ]
    },
    {
      name: 'Measurements',
      items: [
        { label: 'Open Measurements...', action: onMeasurementsOpen },
        { label: 'Load Individual...', action: () => console.log('Load Individual') },
        { label: 'Load Standard...', action: () => console.log('Load Standard') },
        { label: '-' },
        { label: 'Sync Measurements', action: () => console.log('Sync Measurements') },
      ]
    },
    {
      name: 'Window',
      items: [
        { label: 'Tool Options', action: () => console.log('Tool Options') },
        { label: 'History', action: () => console.log('History') },
        { label: 'Properties', action: () => console.log('Properties') },
      ]
    },
    {
      name: 'Help',
      items: [
        { label: 'User Manual', action: () => console.log('User Manual') },
        { label: 'Keyboard Shortcuts', action: () => console.log('Shortcuts') },
        { label: '-' },
        { label: 'About Seamly2D Web', action: () => console.log('About') },
      ]
    }
  ];

  return (
    <Box className="menu-bar">
      {menuItems.map((menu) => (
        <React.Fragment key={menu.name}>
          <Box
            className="menu-item"
            onClick={(e) => handleMenuClick(e, menu.name)}
          >
            {menu.name}
          </Box>
          <Menu
            anchorEl={anchorEl[menu.name]}
            open={Boolean(anchorEl[menu.name])}
            onClose={() => handleMenuClose(menu.name)}
            disableScrollLock={true}
            PaperProps={{
              sx: {
                fontSize: '13px',
                minWidth: '180px',
              }
            }}
          >
            {menu.items.map((item, index) => 
              item.label === '-' ? (
                <hr key={index} style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #ddd' }} />
              ) : (
                <MenuItem 
                  key={item.label} 
                  onClick={() => {
                    item.action?.();
                    handleMenuClose(menu.name);
                  }}
                  sx={{ fontSize: '13px', py: 0.5 }}
                >
                  {item.label}
                </MenuItem>
              )
            )}
          </Menu>
        </React.Fragment>
      ))}
    </Box>
  );
};

export default MenuBar;