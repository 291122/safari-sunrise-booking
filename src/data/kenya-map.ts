/** Simplified Kenya outline (Natural Earth), projected to a 400x483 viewBox. */
export const KENYA_VIEWBOX = { width: 400, height: 483 };
export const KENYA_BOUNDS = { minLng: 33.8, maxLng: 42.0, minLat: -4.8, maxLat: 5.1 };
export const KENYA_PATH =
  "M350.9,290.7 L379.8,330.9 L345.6,350.4 L333.6,370.8 L315.3,374.4 L308.4,408.7 L292.7,428.4 L283.2,460.9 L263.5,477.0 L193.5,428.2 L190.2,399.9 L13.3,300.5 L5.1,295.2 L4.6,243.5 L18.5,223.7 L42.5,191.4 L60.3,155.8 L38.8,99.8 L33.1,75.3 L10.0,41.5 L40.0,12.3 L73.1,-19.8 L98.4,-11.6 L98.4,15.8 L115.1,31.8 L149.0,31.8 L210.8,73.2 L226.2,73.7 L237.6,72.4 L248.4,78.0 L280.9,81.9 L295.4,61.5 L339.9,41.1 L359.6,57.6 L392.9,57.6 L350.3,113.0 L350.9,290.7 Z";

export function projectToMap(lat: number, lng: number) {
  const { minLng, maxLng, minLat, maxLat } = KENYA_BOUNDS;
  return {
    x: ((lng - minLng) / (maxLng - minLng)) * KENYA_VIEWBOX.width,
    y: ((maxLat - lat) / (maxLat - minLat)) * KENYA_VIEWBOX.height,
  };
}
