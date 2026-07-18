# Bastion Mapper (D&D 5e)

A small React + Vite app for building and visualizing a GUI bastion for D&D 5e. The current app provides a starter layout with a drawing canvas and controls for extending the map editor.

## Table of Contents

- [Bastion Mapper (D\&D 5e)](#bastion-mapper-dd-5e)
  - [Table of Contents](#table-of-contents)
  - [Project Description](#project-description)
  - [Usage / How It Works](#usage--how-it-works)
  - [Installation](#installation)
  - [Tech Stack](#tech-stack)
  - [Roadmap](#roadmap)
  - [Author](#author)

## Project Description

Bastion Mapper is a browser-based tool for planning a bastion in a simple visual editor. It is intended to help track rooms, add structural elements, and build out a D&D 5e stronghold in a more interactive way than a static note.

## Usage / How It Works

1. Open the app in your browser.
2. Use the left panel to access bastion-building actions.
3. Use the main canvas to view and eventually place rooms, doors, and annotations.

Right now the app includes a starter room on the canvas and a basic control panel. It is a foundation for a richer map editor rather than a finished rules engine.

## Installation

```powershell
cd bastion5e
npm install
npm run dev
```

Open http://localhost:5173 after the dev server starts.

## Tech Stack

- React 18
- TypeScript
- Vite

## Roadmap

- Add room placement and resizing tools
- Add door and connection editing
- Persist bastion layouts locally
- Add screenshots or a short demo video once the UI is more complete

## Author

Torin Teale

Contact: solarianvulpine@gmail.com
