import React, { useRef, useState, useCallback } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { addElement, setSelectedIds, setHoveredId } from '../../store/slices/canvasSlice';
import { addHistoryEntry } from '../../store/slices/historySlice';
import type { Point, Line, DrawingElement } from '../../types';
import { v4 as uuidv4 } from 'uuid';

const Canvas: React.FC = () => {
  const dispatch = useDispatch();
  const canvasRef = useRef<SVGSVGElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [tempElement, setTempElement] = useState<DrawingElement | null>(null);

  const currentTool = useSelector((state: RootState) => state.app.currentTool);
  const elements = useSelector((state: RootState) => state.canvas.elements);
  const selectedIds = useSelector((state: RootState) => state.canvas.selectedIds);
  const hoveredId = useSelector((state: RootState) => state.canvas.hoveredId);
  const zoom = useSelector((state: RootState) => state.app.zoom);
  const pan = useSelector((state: RootState) => state.app.pan);

  // Convert screen coordinates to canvas coordinates
  const screenToCanvas = useCallback((screenX: number, screenY: number) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (screenX - rect.left - pan.x) / zoom;
    const y = (screenY - rect.top - pan.y) / zoom;
    
    return { x, y };
  }, [zoom, pan]);

  // Handle mouse move
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const canvasPos = screenToCanvas(e.clientX, e.clientY);
    setMousePos(canvasPos);

    if (isDrawing && currentTool === 'line' && tempElement) {
      // Update temp line end point
      const line = tempElement as Line;
      const startPoint = elements.find(el => el.id === line.startPoint) as Point;
      if (startPoint) {
        setTempElement({
          ...line,
          endPoint: `temp-${canvasPos.x}-${canvasPos.y}`,
        });
      }
    }
  }, [screenToCanvas, isDrawing, currentTool, tempElement, elements]);

  // Handle mouse down
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const canvasPos = screenToCanvas(e.clientX, e.clientY);

    switch (currentTool) {
      case 'point':
        const newPoint: Point = {
          id: uuidv4(),
          x: canvasPos.x,
          y: canvasPos.y,
          name: `Point_${elements.filter(el => el.hasOwnProperty('x') && el.hasOwnProperty('y')).length + 1}`,
        };
        dispatch(addElement(newPoint));
        dispatch(addHistoryEntry({ action: 'Add Point', elements: [...elements, newPoint] }));
        break;

      case 'line':
        if (!isDrawing) {
          // First click - create start point and begin line
          const startPoint: Point = {
            id: uuidv4(),
            x: canvasPos.x,
            y: canvasPos.y,
            name: `Point_${elements.filter(el => el.hasOwnProperty('x') && el.hasOwnProperty('y')).length + 1}`,
          };
          
          const newLine: Line = {
            id: uuidv4(),
            startPoint: startPoint.id,
            endPoint: '', // Will be set on second click
            name: `Line_${elements.filter(el => el.hasOwnProperty('startPoint')).length + 1}`,
          };

          dispatch(addElement(startPoint));
          setTempElement(newLine);
          setIsDrawing(true);
        } else {
          // Second click - complete the line
          const endPoint: Point = {
            id: uuidv4(),
            x: canvasPos.x,
            y: canvasPos.y,
            name: `Point_${elements.filter(el => el.hasOwnProperty('x') && el.hasOwnProperty('y')).length + 2}`,
          };

          if (tempElement) {
            const completedLine: Line = {
              ...tempElement as Line,
              endPoint: endPoint.id,
            };

            dispatch(addElement(endPoint));
            dispatch(addElement(completedLine));
            dispatch(addHistoryEntry({ 
              action: 'Add Line', 
              elements: [...elements, endPoint, completedLine] 
            }));
          }

          setTempElement(null);
          setIsDrawing(false);
        }
        break;

      case 'select':
        // Handle selection logic here
        break;
    }
  }, [screenToCanvas, currentTool, isDrawing, tempElement, elements, dispatch]);

  // Handle element click
  const handleElementClick = useCallback((elementId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (currentTool === 'select') {
      if (e.ctrlKey || e.metaKey) {
        // Toggle selection
        const newSelection = selectedIds.includes(elementId)
          ? selectedIds.filter(id => id !== elementId)
          : [...selectedIds, elementId];
        dispatch(setSelectedIds(newSelection));
      } else {
        // Single selection
        dispatch(setSelectedIds([elementId]));
      }
    }
  }, [currentTool, selectedIds, dispatch]);

  // Render drawing elements
  const renderElement = useCallback((element: DrawingElement) => {
    const isSelected = selectedIds.includes(element.id);

    if ('x' in element && 'y' in element) {
      // Point
      const point = element as Point;
      return (
        <circle
          key={point.id}
          cx={point.x}
          cy={point.y}
          r={3}
          className={`canvas-point ${isSelected ? 'selected' : ''}`}
          onClick={(e) => handleElementClick(point.id, e)}
          onMouseEnter={() => dispatch(setHoveredId(point.id))}
          onMouseLeave={() => dispatch(setHoveredId(undefined))}
        />
      );
    }

    if ('startPoint' in element && 'endPoint' in element) {
      // Line
      const line = element as Line;
      const startPoint = elements.find(el => el.id === line.startPoint) as Point;
      const endPoint = elements.find(el => el.id === line.endPoint) as Point;

      if (startPoint && endPoint) {
        return (
          <line
            key={line.id}
            x1={startPoint.x}
            y1={startPoint.y}
            x2={endPoint.x}
            y2={endPoint.y}
            className={`canvas-line ${isSelected ? 'selected' : ''}`}
            onClick={(e) => handleElementClick(line.id, e)}
            onMouseEnter={() => dispatch(setHoveredId(line.id))}
            onMouseLeave={() => dispatch(setHoveredId(undefined))}
          />
        );
      }
    }

    return null;
  }, [selectedIds, hoveredId, elements, handleElementClick, dispatch]);

  // Render temporary element being drawn
  const renderTempElement = useCallback(() => {
    if (!tempElement || !isDrawing) return null;

    if (tempElement.hasOwnProperty('startPoint')) {
      const line = tempElement as Line;
      const startPoint = elements.find(el => el.id === line.startPoint) as Point;
      
      if (startPoint) {
        return (
          <line
            x1={startPoint.x}
            y1={startPoint.y}
            x2={mousePos.x}
            y2={mousePos.y}
            stroke="#1976d2"
            strokeWidth={2}
            strokeDasharray="5,5"
            fill="none"
            pointerEvents="none"
          />
        );
      }
    }

    return null;
  }, [tempElement, isDrawing, elements, mousePos]);

  return (
    <Box 
      className={`seamly-canvas tool-${currentTool}`}
      sx={{ 
        width: '100%', 
        height: '100%', 
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#ffffff'
      }}
    >
      <svg
        ref={canvasRef}
        width="100%"
        height="100%"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        style={{
          cursor: currentTool === 'select' ? 'default' : 'crosshair',
          transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
          transformOrigin: '0 0',
        }}
      >
        {/* Grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Render all elements */}
        {elements.map(renderElement)}

        {/* Render temporary element */}
        {renderTempElement()}

        {/* Crosshair cursor for point tool */}
        {currentTool === 'point' && (
          <g pointerEvents="none">
            <line
              x1={mousePos.x - 10}
              y1={mousePos.y}
              x2={mousePos.x + 10}
              y2={mousePos.y}
              stroke="#1976d2"
              strokeWidth={1}
            />
            <line
              x1={mousePos.x}
              y1={mousePos.y - 10}
              x2={mousePos.x}
              y2={mousePos.y + 10}
              stroke="#1976d2"
              strokeWidth={1}
            />
          </g>
        )}
      </svg>
    </Box>
  );
};

export default Canvas;