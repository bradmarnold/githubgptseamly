import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { HistoryEntry, DrawingElement } from '../../types';

interface HistoryState {
  entries: HistoryEntry[];
  currentIndex: number;
  maxEntries: number;
}

const initialState: HistoryState = {
  entries: [],
  currentIndex: -1,
  maxEntries: 50,
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addHistoryEntry: (state, action: PayloadAction<{ action: string; elements: DrawingElement[] }>) => {
      const { action: actionName, elements } = action.payload;
      
      // Remove any entries after the current index (for redo scenarios)
      state.entries = state.entries.slice(0, state.currentIndex + 1);
      
      // Add new entry
      const entry: HistoryEntry = {
        id: Date.now().toString(),
        action: actionName,
        timestamp: new Date().toISOString(), // Use ISO string instead of Date object
        elements: JSON.parse(JSON.stringify(elements)), // Deep clone
      };
      
      state.entries.push(entry);
      
      // Limit entries to maxEntries
      if (state.entries.length > state.maxEntries) {
        state.entries = state.entries.slice(-state.maxEntries);
      }
      
      state.currentIndex = state.entries.length - 1;
    },
    undo: (state) => {
      if (state.currentIndex > 0) {
        state.currentIndex--;
      }
    },
    redo: (state) => {
      if (state.currentIndex < state.entries.length - 1) {
        state.currentIndex++;
      }
    },
    clearHistory: (state) => {
      state.entries = [];
      state.currentIndex = -1;
    },
    setMaxEntries: (state, action: PayloadAction<number>) => {
      state.maxEntries = Math.max(1, action.payload);
      if (state.entries.length > state.maxEntries) {
        const startIndex = state.entries.length - state.maxEntries;
        state.entries = state.entries.slice(startIndex);
        state.currentIndex = Math.min(state.currentIndex, state.entries.length - 1);
      }
    },
  },
});

export const {
  addHistoryEntry,
  undo,
  redo,
  clearHistory,
  setMaxEntries,
} = historySlice.actions;

export default historySlice.reducer;