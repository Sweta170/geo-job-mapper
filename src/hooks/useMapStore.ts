import type { MapFeature, MapFeatureCollection, ShapeType } from '../types/map';
import { v4 as uuidv4 } from 'uuid';
import shapeLimits from '../config/shapeLimits';
import { create } from 'zustand';

interface MapState {
  features: MapFeature[];
  addFeature: (feature: MapFeature) => void;
  updateFeature: (feature: MapFeature) => void;
  removeFeature: (id: string) => void;
  clearAll: () => void;
  getFeatureCountByType: (type: ShapeType) => number;
}

export const useMapStore = create<MapState>((set, get) => ({
  features: [],
  addFeature: (feature) => {
    set((state) => ({ features: [...state.features, feature] }));
  },
  updateFeature: (feature) => {
    set((state) => ({
      features: state.features.map((f) => (f.properties.id === feature.properties.id ? feature : f)),
    }));
  },
  removeFeature: (id) => {
    set((state) => ({ features: state.features.filter((f) => f.properties.id !== id) }));
  },
  clearAll: () => set({ features: [] }),
  getFeatureCountByType: (type) => {
    return get().features.filter((f) => f.properties.type === type).length;
  },
}));
