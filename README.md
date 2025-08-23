# Seamly2D Web Application

A modern web-based pattern design application built with React TypeScript frontend and Node.js Express backend.

## Project Structure

```
├── backend/                 # Node.js Express API server
│   ├── src/                # TypeScript source files
│   │   └── index.ts        # Main server file
│   ├── dist/               # Compiled JavaScript (generated)
│   ├── package.json        # Backend dependencies
│   ├── tsconfig.json       # TypeScript configuration
│   └── .env.example        # Environment variables template
├── frontend/               # React TypeScript application
│   ├── src/                # React source files
│   │   ├── components/     # React components
│   │   │   ├── Header.tsx
│   │   │   └── PatternCanvas.tsx
│   │   ├── App.tsx         # Main App component
│   │   └── index.tsx       # Entry point
│   ├── public/             # Static assets
│   ├── package.json        # Frontend dependencies
│   └── tsconfig.json       # TypeScript configuration
├── public/                 # Shared static assets
│   └── assets/             # Images, styles, etc.
└── README.md               # This file
```

## Prerequisites

- Node.js (v20 or higher)
- npm (v10 or higher)

## Quick Start

### 1. Clone the repository
```bash
git clone <repository-url>
cd githubgptseamly
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
npm run build
npm start
```

The backend server will start on `http://localhost:3001`

### 3. Setup Frontend

```bash
cd ../frontend
npm install
npm start
```

The frontend development server will start on `http://localhost:3000`

## Development

### Backend Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server

### Frontend Development

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Environment Variables

Create a `.env` file in the backend directory with:

```
PORT=3001
NODE_ENV=development
```

## API Endpoints

- `GET /` - Server status
- `GET /api/health` - Health check endpoint

## Features

- ✅ React TypeScript frontend with modern UI
- ✅ Node.js Express backend with TypeScript
- ✅ CORS enabled for cross-origin requests
- ✅ Component-based architecture
- ✅ Development and production builds
- 🚧 Pattern design canvas (placeholder)
- 🚧 Pattern creation tools
- 🚧 File import/export
- 🚧 Real-time collaboration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.