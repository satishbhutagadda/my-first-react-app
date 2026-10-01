# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Create React App (CRA) project bootstrapped with TypeScript. It's a standard React 19 application with testing infrastructure already configured.

## Tech Stack

- **React**: 19.2.8 with TypeScript
- **Testing**: Jest + React Testing Library
- **Build Tool**: Create React App (react-scripts 5.0.1)
- **Type Checking**: TypeScript 4.9.5

## Common Commands

```bash
npm start          # Start the development server (http://localhost:3000)
npm run build      # Create a production build
npm test           # Run tests in watch mode
npm test -- --coverage  # Run tests with coverage report
npm run eject      # One-way operation to expose CRA configuration (avoid unless necessary)
```

### Running Single Tests
```bash
npm test -- App.test.tsx  # Run a specific test file
npm test -- --testNamePattern="test name"  # Run tests matching a pattern
```

## Project Structure

- **src/**: Main application source code
  - `App.tsx`: Root component (currently a basic React example)
  - `index.tsx`: React DOM entry point using React 19's root API
  - `setupTests.ts`: Jest configuration for testing setup
  - `reportWebVitals.ts`: Web performance monitoring integration
- **public/**: Static assets and HTML template
  - `index.html`: Single page entry point
- **package.json**: Project dependencies and npm scripts

## Development Notes

- **React Version**: Uses React 19 with the new root API in `index.tsx`
- **TypeScript Strict Mode**: React.StrictMode is enabled in development to surface potential issues
- **ESLint Configuration**: Extends react-app and react-app/jest presets (built into CRA)
- **Browser Support**: Targets modern browsers; see browserslist configuration in package.json for details
- **CSS**: Uses standard CSS files (App.css, index.css) - no CSS-in-JS setup

## Testing Setup

Testing is pre-configured with Jest and React Testing Library. The `setupTests.ts` file handles test environment configuration. Use React Testing Library's user-centric testing patterns (querying by role, label, text) rather than implementation details.
