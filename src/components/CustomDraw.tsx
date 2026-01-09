
// CustomDraw uses native Leaflet and Leaflet.draw for drawing tools.
// No react-leaflet-draw or unsupported imports are used.
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L, { Map as LeafletMap } from 'leaflet';
import 'leaflet-draw';
// Patch global L for leaflet-draw (for Vite/ESM)
if (typeof window !== 'undefined' && !(L as any).Draw && (window as any).L && (window as any).L.Draw) {
  (L as any).Draw = (window as any).L.Draw;
}

interface CustomDrawProps {
  onDraw: (layer: L.Layer, type: string) => void;
}

/**
 * CustomDraw attaches basic Leaflet draw controls for polygon, rectangle, circle, and polyline.
 * Calls onDraw when a shape is completed.
 */

export default function CustomDraw({ onDraw }: CustomDrawProps) {

  const map = useMap();
  useEffect(() => {
    if (!map) return;
    // Debug: log the map instance and L.Draw
    console.log('CustomDraw map:', map);
    console.log('L.Draw:', (L as any).Draw);
    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);

    // Helper to style buttons
    const styleBtn = (btn: HTMLButtonElement, color: string) => {
      btn.style.background = color;
      btn.style.color = '#fff';
      btn.style.border = 'none';
      btn.style.borderRadius = '4px';
      btn.style.margin = '2px';
      btn.style.padding = '6px 12px';
      btn.style.fontWeight = 'bold';
      btn.style.cursor = 'pointer';
      btn.style.boxShadow = '0 1px 4px #0002';
    };

    // Polygon button
    const polygonBtn = L.DomUtil.create('button', 'leaflet-bar') as HTMLButtonElement;
    polygonBtn.innerHTML = 'Polygon';
    styleBtn(polygonBtn, '#1976d2');
    polygonBtn.title = 'Draw Polygon';
    polygonBtn.onclick = () => {
      const drawer = new (L as any).Draw.Polygon(map, { showArea: true });
      drawer.enable();
      map.once('draw:created', (e: any) => {
        drawnItems.addLayer(e.layer);
        onDraw(e.layer, 'polygon');
      });
    };
    // Rectangle button
    const rectBtn = L.DomUtil.create('button', 'leaflet-bar') as HTMLButtonElement;
    rectBtn.innerHTML = 'Rectangle';
    styleBtn(rectBtn, '#388e3c');
    rectBtn.title = 'Draw Rectangle';
    rectBtn.onclick = () => {
      const drawer = new (L as any).Draw.Rectangle(map);
      drawer.enable();
      map.once('draw:created', (e: any) => {
        drawnItems.addLayer(e.layer);
        onDraw(e.layer, 'rectangle');
      });
    };
    // Circle button
    const circleBtn = L.DomUtil.create('button', 'leaflet-bar') as HTMLButtonElement;
    circleBtn.innerHTML = 'Circle';
    styleBtn(circleBtn, '#fbc02d');
    circleBtn.title = 'Draw Circle';
    circleBtn.onclick = () => {
      const drawer = new (L as any).Draw.Circle(map);
      drawer.enable();
      map.once('draw:created', (e: any) => {
        drawnItems.addLayer(e.layer);
        onDraw(e.layer, 'circle');
      });
    };
    // Polyline button
    const lineBtn = L.DomUtil.create('button', 'leaflet-bar') as HTMLButtonElement;
    lineBtn.innerHTML = 'Line';
    styleBtn(lineBtn, '#d32f2f');
    lineBtn.title = 'Draw Line';
    lineBtn.onclick = () => {
      const drawer = new (L as any).Draw.Polyline(map);
      drawer.enable();
      map.once('draw:created', (e: any) => {
        drawnItems.addLayer(e.layer);
        onDraw(e.layer, 'lineString');
      });
    };
    // Add buttons to map
    const container = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
    container.style.display = 'flex';
    container.style.flexDirection = 'row';
    container.style.background = '#fff';
    container.style.padding = '4px';
    container.style.borderRadius = '6px';
    container.style.boxShadow = '0 2px 8px #0002';
    container.appendChild(polygonBtn);
    container.appendChild(rectBtn);
    container.appendChild(circleBtn);
    container.appendChild(lineBtn);
    const control = L.Control.extend({
      onAdd: () => container,
      onRemove: () => {},
    });
    const ctrl = new control({ position: 'topright' });
    map.addControl(ctrl);
    return () => {
      map.removeControl(ctrl);
      map.removeLayer(drawnItems);
    };
  }, [map, onDraw]);
  return null;
}
