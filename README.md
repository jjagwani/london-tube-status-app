
# London Tube Status App

This project is a React-based web application that provides live status updates for all London Underground tube lines. It features a modern UI built with Material-UI, error boundaries for robust handling, and leverages Axios for API requests.

## Features
- Live status of all London tube lines
- Responsive and accessible UI
- Error boundary for graceful error handling
- Modular codebase with reusable components
- Unit and integration tests using Jest and React Testing Library

## Getting Started

### Prerequisites
- Node.js (v22 or above recommended)
- npm (comes with Node.js)

### Installation
1. Clone the repository:
	```powershell
	git clone https://github.com/jjagwani/london-tube-status-app.git
	cd london-tube-status-app
	```
2. Install dependencies:
	```powershell
	npm install
	```

### Running the Application
To start the development server:
```powershell
npm run start
```
- This will launch the app at `http://localhost:8080` (default).

- Open browser and navigate to http://localhost:8080 and use the application.

- Proxy settings are already baked into rspack.config.ts to bypass CORS issue, no explicit settings or enviornment variables are needed.

To build for production:
```powershell
npm run build
```

### Running Tests
To run all tests:
```powershell
npm run test
```
Tests are written using Jest and React Testing Library. Test files are located alongside their respective components in the `src/Components/` directory.

### Linting
To check code style and lint errors:
```powershell
npm run lint
```
To automatically fix lint errors:
```powershell
npm run lint:fix
```

## Project Structure
```
src/
  App.tsx                # Main app entry
  AppRoutes/             # Routing logic
  Components/            # UI components
  API/                   # API client (Axios)
  Theme/                 # Theme and global styles
  Interfaces/, Types/    # TypeScript interfaces and types
  Utils/                 # Utility functions
```

