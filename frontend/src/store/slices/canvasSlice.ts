import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CanvasState, DrawingElement } from '../../types';

const initialState: CanvasState = {
  elements: [],
  selectedIds: [],
  isDragging: false,
};

const canvasSlice = createSlice({
  name: 'canvas',
  initialState,
  reducers: {
    addElement: (state, action: PayloadAction<DrawingElement>) => {
      state.elements.push(action.payload);
    },
    updateElement: (state, action: PayloadAction<{ id: string; updates: Partial<DrawingElement> }>) => {
      const { id, updates } = action.payload;
      const index = state.elements.findIndex(el => el.id === id);
      if (index !== -1) {
        state.elements[index] = { ...state.elements[index], ...updates };
      }
    },
    removeElement: (state, action: PayloadAction<string>) => {
      state.elements = state.elements.filter(el => el.id !== action.payload);
      state.selectedIds = state.selectedIds.filter(id => id !== action.payload);
    },
    removeElements: (state, action: PayloadAction<string[]>) => {
      const idsToRemove = new Set(action.payload);
      state.elements = state.elements.filter(el => !idsToRemove.has(el.id));
      state.selectedIds = state.selectedIds.filter(id => !idsToRemove.has(id));
    },
    setElements: (state, action: PayloadAction<DrawingElement[]>) => {
      state.elements = action.payload;
    },
    clearCanvas: (state) => {
      state.elements = [];
      state.selectedIds = [];
      state.hoveredId = undefined;
    },
    setSelectedIds: (state, action: PayloadAction<string[]>) => {
      state.selectedIds = action.payload;
    },
    addSelectedId: (state, action: PayloadAction<string>) => {
      if (!state.selectedIds.includes(action.payload)) {
        state.selectedIds.push(action.payload);
      }
    },
    removeSelectedId: (state, action: PayloadAction<string>) => {
      state.selectedIds = state.selectedIds.filter(id => id !== action.payload);
    },
    clearSelection: (state) => {
      state.selectedIds = [];
    },
    setHoveredId: (state, action: PayloadAction<string | undefined>) => {
      state.hoveredId = action.payload;
    },
    setDragging: (state, action: PayloadAction<{ isDragging: boolean; dragStart?: { x: number; y: number } }>) => {
      state.isDragging = action.payload.isDragging;
      state.dragStart = action.payload.dragStart;
    },
  },
});

export const {
  addElement,
  updateElement,
  removeElement,
  removeElements,
  setElements,
  clearCanvas,
  setSelectedIds,
  addSelectedId,
  removeSelectedId,
  clearSelection,
  setHoveredId,
  setDragging,
} = canvasSlice.actions;

export default canvasSlice.reducer;