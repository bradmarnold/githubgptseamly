import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Tab,
  Tabs,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  IconButton,
  Typography,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import type { Measurement } from '../../types';

interface MeasurementsWindowProps {
  open: boolean;
  onClose: () => void;
}

const MeasurementsWindow: React.FC<MeasurementsWindowProps> = ({ open, onClose }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [measurements, setMeasurements] = useState<Measurement[]>([
    { id: '1', name: 'bust', value: 88, description: 'Bust circumference', group: 'circumference' },
    { id: '2', name: 'waist', value: 68, description: 'Waist circumference', group: 'circumference' },
    { id: '3', name: 'hip', value: 96, description: 'Hip circumference', group: 'circumference' },
    { id: '4', name: 'height', value: 168, description: 'Full height', group: 'vertical' },
  ]);
  
  const [editingMeasurement, setEditingMeasurement] = useState<Measurement | null>(null);
  const [newMeasurement, setNewMeasurement] = useState<Partial<Measurement>>({
    name: '',
    value: 0,
    description: '',
    group: 'custom',
  });

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleAddMeasurement = () => {
    if (newMeasurement.name && newMeasurement.value !== undefined) {
      const measurement: Measurement = {
        id: Date.now().toString(),
        name: newMeasurement.name,
        value: newMeasurement.value,
        description: newMeasurement.description || '',
        group: newMeasurement.group || 'custom',
      };
      setMeasurements([...measurements, measurement]);
      setNewMeasurement({ name: '', value: 0, description: '', group: 'custom' });
    }
  };

  const handleDeleteMeasurement = (id: string) => {
    setMeasurements(measurements.filter(m => m.id !== id));
  };

  const handleEditMeasurement = (measurement: Measurement) => {
    setEditingMeasurement(measurement);
  };

  const handleSaveEdit = () => {
    if (editingMeasurement) {
      setMeasurements(measurements.map(m => 
        m.id === editingMeasurement.id ? editingMeasurement : m
      ));
      setEditingMeasurement(null);
    }
  };

  const renderMeasurementsTable = () => (
    <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell align="right">Value (cm)</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Group</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {measurements.map((measurement) => (
            <TableRow key={measurement.id}>
              <TableCell>
                {editingMeasurement?.id === measurement.id ? (
                  <TextField
                    size="small"
                    value={editingMeasurement.name}
                    onChange={(e) => setEditingMeasurement({
                      ...editingMeasurement,
                      name: e.target.value
                    })}
                  />
                ) : (
                  measurement.name
                )}
              </TableCell>
              <TableCell align="right">
                {editingMeasurement?.id === measurement.id ? (
                  <TextField
                    size="small"
                    type="number"
                    value={editingMeasurement.value}
                    onChange={(e) => setEditingMeasurement({
                      ...editingMeasurement,
                      value: parseFloat(e.target.value)
                    })}
                  />
                ) : (
                  measurement.value
                )}
              </TableCell>
              <TableCell>
                {editingMeasurement?.id === measurement.id ? (
                  <TextField
                    size="small"
                    value={editingMeasurement.description || ''}
                    onChange={(e) => setEditingMeasurement({
                      ...editingMeasurement,
                      description: e.target.value
                    })}
                  />
                ) : (
                  measurement.description
                )}
              </TableCell>
              <TableCell>{measurement.group}</TableCell>
              <TableCell align="center">
                {editingMeasurement?.id === measurement.id ? (
                  <Button size="small" onClick={handleSaveEdit}>Save</Button>
                ) : (
                  <>
                    <IconButton size="small" onClick={() => handleEditMeasurement(measurement)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDeleteMeasurement(measurement.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}
          {/* Add new measurement row */}
          <TableRow>
            <TableCell>
              <TextField
                size="small"
                placeholder="Name"
                value={newMeasurement.name}
                onChange={(e) => setNewMeasurement({
                  ...newMeasurement,
                  name: e.target.value
                })}
              />
            </TableCell>
            <TableCell>
              <TextField
                size="small"
                type="number"
                placeholder="Value"
                value={newMeasurement.value}
                onChange={(e) => setNewMeasurement({
                  ...newMeasurement,
                  value: parseFloat(e.target.value) || 0
                })}
              />
            </TableCell>
            <TableCell>
              <TextField
                size="small"
                placeholder="Description"
                value={newMeasurement.description}
                onChange={(e) => setNewMeasurement({
                  ...newMeasurement,
                  description: e.target.value
                })}
              />
            </TableCell>
            <TableCell>{newMeasurement.group}</TableCell>
            <TableCell align="center">
              <IconButton size="small" onClick={handleAddMeasurement}>
                <AddIcon fontSize="small" />
              </IconButton>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        SeamlyME - Measurements
      </DialogTitle>
      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="Individual" />
            <Tab label="Standard" />
            <Tab label="Templates" />
          </Tabs>
        </Box>

        {activeTab === 0 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Individual Measurements
            </Typography>
            {renderMeasurementsTable()}
          </Box>
        )}

        {activeTab === 1 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Standard Size Tables
            </Typography>
            <Typography color="text.secondary">
              Standard measurement tables will be displayed here.
            </Typography>
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Measurement Templates
            </Typography>
            <Typography color="text.secondary">
              Pre-defined measurement templates will be displayed here.
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default MeasurementsWindow;