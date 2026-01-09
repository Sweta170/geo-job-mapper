
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet-draw/dist/leaflet.draw.css';
import 'leaflet-draw';
import 'leaflet/dist/leaflet.css';
import CustomDraw from './components/CustomDraw';
import { useMapStore } from './hooks/useMapStore';
import { v4 as uuidv4 } from 'uuid';
import { checkPolygonOverlap, isPolygonal } from './utils/spatial';

import 'leaflet-draw/dist/leaflet.draw.css';
import 'leaflet-draw';

import './App.css';



import { useState, useRef, useEffect } from 'react';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

function App() {
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' });
  const [leafletMap, setLeafletMap] = useState<any>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (mapRef.current && !leafletMap) {
      setLeafletMap(mapRef.current);
    }
  }, [mapRef, leafletMap]);
  const features = useMapStore((s) => s.features);
  const addFeature = useMapStore((s) => s.addFeature);
  // ...existing code...

  // Export all features as GeoJSON
  const handleExport = () => {
    if (!features.length) {
      setSnackbar({ open: true, message: 'No features to export.', severity: 'error' });
      return;
    }
    const geojson = {
      type: 'FeatureCollection',
      features: features,
    };
    const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'features.geojson';
    a.click();
    URL.revokeObjectURL(url);
    setSnackbar({ open: true, message: 'GeoJSON exported!', severity: 'success' });
  };


  // Convert Leaflet layer to GeoJSON Feature
  const layerToFeature = (layer: any, type: string): any => {
    const geojson = layer.toGeoJSON();
    return {
      ...geojson,
      properties: {
        ...geojson.properties,
        id: uuidv4(),
        type,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    };
  };

  const handleCreated = (e: any) => {
    const { layerType, layer } = e;
    let type = layerType;
    if (type === 'polyline') type = 'lineString';
    if (type === 'rectangle') type = 'rectangle';
    if (type === 'polygon') type = 'polygon';
    if (type === 'circle') type = 'circle';
    const feature = layerToFeature(layer, type);

    // Only enforce spatial constraints for polygonal shapes
    if (isPolygonal(type)) {
      // Only compare with existing polygonal features
      const existingPolys = features.filter(f => isPolygonal(f.properties.type));
      const overlapResult = checkPolygonOverlap(feature, existingPolys);
      if (overlapResult.status === 'encloses') {
        setSnackbar({ open: true, message: 'Creation blocked: New polygon fully encloses an existing polygon.', severity: 'error' });
        return;
      }
      if (overlapResult.status === 'partial' && overlapResult.geometry) {
        // Trim overlapping part
        const trimmedFeature = {
          ...feature,
          geometry: overlapResult.geometry,
        };
        addFeature(trimmedFeature);
        return;
      }
      // No overlap
      addFeature(feature);
      return;
    }
    // For non-polygonal shapes (lines), just add
    addFeature(feature);
  };

  // Removed unused handleEdited and handleDeleted

  return (
    <>
      <button
        style={{ position: 'absolute', top: 16, left: 16, zIndex: 1000, padding: '10px 22px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 600, fontSize: 18, boxShadow: '0 2px 8px #0002', cursor: 'pointer', transition: 'background 0.2s' }}
        onClick={handleExport}
        onMouseOver={e => (e.currentTarget.style.background = '#1565c0')}
        onMouseOut={e => (e.currentTarget.style.background = '#1976d2')}
      >
        Export GeoJSON
      </button>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <MuiAlert elevation={6} variant="filled" severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
      <MapContainer
        center={[51.505, -0.09]}
        zoom={13}
        style={{ height: '100vh', width: '100vw' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {leafletMap && (
          <CustomDraw
            map={leafletMap}
            onDraw={(layer, type) => handleCreated({ layerType: type, layer })}
          />
        )}
      </MapContainer>
    </>
  );
}

export default App
