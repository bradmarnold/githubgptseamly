import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppState, ToolType, Pattern, MeasurementSet, ToolOptions } from '../../types';

const initialState: AppState = {
  currentTool: 'select',
  toolOptions: {},
  selectedElements: [],
  zoom: 1.0,
  pan: { x: 0, y: 0 },
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setCurrentTool: (state, action: PayloadAction<ToolType>) => {
      state.currentTool = action.payload;
      state.selectedElements = []; // Clear selection when changing tools
    },
    setToolOptions: (state, action: PayloadAction<ToolOptions>) => {
      state.toolOptions = action.payload;
    },
    setSelectedElements: (state, action: PayloadAction<string[]>) => {
      state.selectedElements = action.payload;
    },
    addSelectedElement: (state, action: PayloadAction<string>) => {
      if (!state.selectedElements.includes(action.payload)) {
        state.selectedElements.push(action.payload);
      }
    },
    removeSelectedElement: (state, action: PayloadAction<string>) => {
      state.selectedElements = state.selectedElements.filter(id => id !== action.payload);
    },
    clearSelection: (state) => {
      state.selectedElements = [];
    },
    setCurrentPattern: (state, action: PayloadAction<Pattern | undefined>) => {
      state.currentPattern = action.payload;
    },
    setCurrentMeasurementSet: (state, action: PayloadAction<MeasurementSet | undefined>) => {
      state.currentMeasurementSet = action.payload;
    },
    setZoom: (state, action: PayloadAction<number>) => {
      state.zoom = Math.max(0.1, Math.min(5.0, action.payload));
    },
    setPan: (state, action: PayloadAction<{ x: number; y: number }>) => {
      state.pan = action.payload;
    },
    resetView: (state) => {
      state.zoom = 1.0;
      state.pan = { x: 0, y: 0 };
    },
  },
});

export const {
  setCurrentTool,
  setToolOptions,
  setSelectedElements,
  addSelectedElement,
  removeSelectedElement,
  clearSelection,
  setCurrentPattern,
  setCurrentMeasurementSet,
  setZoom,
  setPan,
  resetView,
} = appSlice.actions;

export default appSlice.reducer;