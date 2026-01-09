import type { Feature, FeatureCollection, GeoJsonObject, Geometry } from 'geojson';

export type ShapeType = 'polygon' | 'rectangle' | 'circle' | 'lineString';

export interface ShapeMeta {
  id: string;
  type: ShapeType;
  createdAt: string;
  updatedAt: string;
}

export interface MapFeature extends Feature {
  properties: ShapeMeta & Record<string, any>;
}

export interface MapFeatureCollection extends FeatureCollection {
  features: MapFeature[];
}
