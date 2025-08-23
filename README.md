# Seamly2D Web

A modern web application recreation of the Seamly2D desktop CAD application for pattern making.

## Overview

Seamly2D Web is a faithful web-based recreation of the open-source Seamly2D pattern-making program. This application provides all the core functionality of the desktop version including drawing tools, parametric formulas, measurements management, and pattern operations.

## Features

- **Complete UI Recreation**: Faithful reproduction of the Seamly2D interface including title bar, menus, toolbars, canvas, and panels
- **Drawing Tools**: Points, lines, curves, arcs, and elliptical arcs with full mouse interaction
- **Pattern Operations**: Union, piece path, seam allowance, and detail operations
- **Parametric Formulas**: Support for formulas in segment lengths and angles with conditional statements
- **Measurements Management**: Dedicated SeamlyME window for creating and editing measurement tables
- **File Operations**: Create, save, load, and print pattern files
- **Export Capabilities**: Export patterns to SVG and PDF formats
- **Internationalization**: Multi-language support following desktop app practices

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **State Management**: Redux Toolkit
- **UI Components**: Material-UI (styled to match Seamly2D aesthetics)
- **Canvas**: HTML5 Canvas with SVG overlay for precision drawing
- **Backend**: Node.js + Express for file operations
- **Build Tools**: Vite for fast development and optimized builds

## Project Structure

```
/
├── frontend/          # React TypeScript frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── store/        # Redux store and slices
│   │   ├── utils/        # Utility functions
│   │   └── types/        # TypeScript type definitions
│   └── public/           # Static assets
├── backend/           # Node.js backend
│   └── src/              # Backend source code
├── shared/            # Shared types and utilities
├── docs/              # Documentation
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser with ES2020+ support

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/bradmarnold/githubgptseamly.git
   cd githubgptseamly
   ```

2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

3. Install backend dependencies:
   ```bash
   cd ../backend
   npm install
   ```

### Development

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. In a new terminal, start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Build the backend:
   ```bash
   cd backend
   npm run build
   ```

## Usage

The application replicates the Seamly2D desktop interface:

1. **Main Window**: Contains the drawing canvas, toolbars, and panels
2. **Menu Bar**: File, Edit, View, Measurements, Window, Help menus
3. **Tool Options**: Dynamic panel showing options for the selected tool
4. **Drawing Canvas**: Main area for creating and editing patterns
5. **History Panel**: Shows operation history with undo/redo capabilities
6. **Measurements Window**: Separate window for managing body measurements

### Creating a Pattern

1. Use the drawing tools to create points, lines, and curves
2. Apply operations like union and piece path to create pattern pieces
3. Add seam allowances and detail information
4. Save your pattern or export to SVG/PDF

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Original Seamly2D desktop application developers
- The pattern-making community for feedback and requirements