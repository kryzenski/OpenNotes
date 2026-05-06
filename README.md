# Sticky Notes

A simple and elegant sticky notes desktop application built with Electron.

## Features

- **Quick Notes:** Create and manage sticky notes on your desktop.
- **Cross-Platform:** Built with Electron for compatibility across Windows, macOS, and Linux.
- **Lightweight:** Designed to be fast and non-intrusive.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository (or download the source):
   ```bash
   git clone <your-repository-url>
   cd sticky-notes-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development

To run the application in development mode:
```bash
npm start
```

### Building the Application

To create a production-ready installer for Windows:
```bash
npm run build
```
The output will be located in the `dist/` directory.

## Project Structure

- `main.js`: The main process script that controls the application lifecycle.
- `renderer.js`: The script for the renderer process (the UI).
- `preload.js`: Exposes secure APIs to the renderer process.
- `index.html`: The main user interface.
- `style.css`: Styles for the application.

## License

This project is Open Source and licensed under the terms of The Unlicense.
