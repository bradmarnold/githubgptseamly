// Pattern related types
export interface Point {
  id: string;
  x: number;
  y: number;
  name?: string;
}

export interface Line {
  id: string;
  startPoint: string; // Point ID
  endPoint: string;   // Point ID
  name?: string;
}

export interface Curve {
  id: string;
  startPoint: string;
  endPoint: string;
  controlPoint1: string;
  controlPoint2?: string;
  name?: string;
}

export interface Arc {
  id: string;
  center: string;     // Point ID
  radius: number;
  startAngle: number;
  endAngle: number;
  name?: string;
}

export interface EllipticalArc {
  id: string;
  center: string;     // Point ID
  radiusX: number;
  radiusY: number;
  rotation: number;
  startAngle: number;
  endAngle: number;
  name?: string;
}

export type DrawingElement = Point | Line | Curve | Arc | EllipticalArc;

export interface Pattern {
  id: string;
  name: string;
  elements: DrawingElement[];
  measurements: string; // Measurement set ID
  createdAt: Date;
  modifiedAt: Date;
}

// Measurement types
export interface Measurement {
  id: string;
  name: string;
  value: number;
  formula?: string;
  description?: string;
  group?: string;
}

export interface MeasurementSet {
  id: string;
  name: string;
  measurements: Measurement[];
  type: 'individual' | 'standard';
  createdAt: Date;
  modifiedAt: Date;
}

// Tool types
export type ToolType = 
  | 'select'
  | 'point'
  | 'line'
  | 'curve'
  | 'arc'
  | 'elliptical-arc'
  | 'union'
  | 'piece-path'
  | 'seam-allowance';

export interface ToolOptions {
  [key: string]: any;
}

// Application state types
export interface AppState {
  currentTool: ToolType;
  toolOptions: ToolOptions;
  selectedElements: string[];
  currentPattern?: Pattern;
  currentMeasurementSet?: MeasurementSet;
  zoom: number;
  pan: { x: number; y: number };
}

// Canvas types
export interface CanvasState {
  elements: DrawingElement[];
  selectedIds: string[];
  hoveredId?: string;
  isDragging: boolean;
  dragStart?: { x: number; y: number };
}

// History types
export interface HistoryEntry {
  id: string;
  action: string;
  timestamp: string; // Changed from Date to string for serialization
  elements: DrawingElement[];
}