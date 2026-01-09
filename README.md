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
