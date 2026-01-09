# GeoDraw: GIS Drawing & Export App

## Overview
GeoDraw is a React + TypeScript web application for drawing, editing, and exporting geometrical features on an OpenStreetMap-based map. It enforces strict spatial constraints and exports all features as valid GeoJSON.

## Features
- OpenStreetMap rendering (Leaflet)
- Draw, edit, and manage: Polygon, Rectangle, Circle, LineString
- Non-overlapping rules for polygonal shapes (Turf.js)
- Export all features as valid GeoJSON
- Configurable shape limits
- Modern, responsive UI with visual feedback

## Setup & Run
```bash
npm install
npm run dev
```
Visit [http://localhost:5173](http://localhost:5173)

## Polygon Overlap & Trimming Logic
- **No overlap allowed**: New polygons, rectangles, or circles cannot overlap existing polygonal shapes.
- **Partial overlap**: The overlapping portion is trimmed using Turf.js `difference`.
- **Full enclosure**: If a new polygon fully encloses an existing one, creation is blocked and a UI error is shown.
- **LineStrings**: Can cross or overlap any geometry freely.

## Sample Exported GeoJSON
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": { "type": "Polygon", "coordinates": [[...]] },
      "properties": {
        "id": "...",
        "type": "polygon",
        "createdAt": "...",
        "updatedAt": "..."
      }
    }
  ]
}
```

## Folder Structure
```
src/
  components/    # Map, drawing, UI components
  hooks/         # Zustand store
  utils/         # Spatial logic (Turf.js)
  config/        # Shape limits
  types/         # TypeScript types
```

## Deployment
- Deploy to Vercel, Netlify, or GitHub Pages for production.

---
**Author:** [Your Name]
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

🌍 Geo Job Mapper
Geo Job Mapper is a modern web-based GIS application that lets you draw, manage, and export spatial features directly on an interactive OpenStreetMap. Built with React, TypeScript, and Leaflet, it’s designed for anyone who needs to visualize, annotate, or export geospatial data—no desktop GIS software required.

🚀 Features
Interactive Map: Pan and zoom on a live OpenStreetMap background.
Custom Drawing Tools: Draw polygons, rectangles, circles, and lines with a simple click.
Spatial Constraints: Prevents invalid overlaps and enclosures using advanced spatial logic (Turf.js).
State Management: All features are managed globally for a seamless experience.
GeoJSON Export: Download your drawn features as a valid GeoJSON file for use in other GIS tools.
Responsive UI: Works great on both desktop and mobile devices.
Material UI Feedback: Get instant feedback on your actions with stylish notifications.
Open Source & Extensible: Built with React 19, TypeScript, Vite, Zustand, MUI, Turf.js, and Leaflet.
Production Ready: Easily deployable to Vercel, Netlify, or GitHub Pages.
🎯 Use Cases
Visualizing job locations or service areas
Urban planning and zoning
Field data collection
Educational mapping projects
Any scenario where you need to draw and export map features
