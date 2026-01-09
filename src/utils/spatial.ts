import type { Feature, Polygon, MultiPolygon, Geometry } from 'geojson';
import * as turf from '@turf/turf';

/**
 * Checks if a new polygonal feature overlaps with any existing polygonal features.
 * Returns:
 *   - 'none' if no overlap
 *   - 'partial' if partial overlap (returns difference geometry)
 *   - 'encloses' if new fully encloses existing (returns null, block creation)
 */
export function checkPolygonOverlap(newFeature: Feature, existingFeatures: Feature[]): {
  status: 'none' | 'partial' | 'encloses',
  geometry?: Geometry
} {
  const newPoly = turf.getGeom(newFeature) as Polygon | MultiPolygon;
  let overlap = false;
  let encloses = false;
  let diffGeom: Geometry = newPoly;

  for (const feat of existingFeatures) {
    const existingPoly = turf.getGeom(feat) as Polygon | MultiPolygon;
    if (turf.booleanContains(newPoly, existingPoly)) {
      encloses = true;
      break;
    }
    if (turf.booleanOverlap(newPoly, existingPoly)) {
      overlap = true;
      // Subtract overlap (Turf v7: difference(poly1, poly2))
      const diff = turf.difference(
        turf.featureCollection([
          turf.feature(diffGeom),
          turf.feature(existingPoly)
        ])
      );
      diffGeom = (diff && diff.geometry) ? diff.geometry : diffGeom;
    }
  }
  if (encloses) return { status: 'encloses' };
  if (overlap) return { status: 'partial', geometry: diffGeom };
  return { status: 'none' };
}

/**
 * Utility to check if a feature is polygonal (polygon, rectangle, circle-as-polygon)
 */
export function isPolygonal(type: string) {
  return type === 'polygon' || type === 'rectangle' || type === 'circle';
}
