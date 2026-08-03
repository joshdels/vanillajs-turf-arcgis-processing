import * as maplibregl from "https://unpkg.com/maplibre-gl@^6.0.0/dist/maplibre-gl.mjs";

export const map = new maplibregl.Map({
  container: "map",
  style:
    "https://raw.githubusercontent.com/go2garret/maps/main/src/assets/json/openStreetMap.json",
  center: [0, 0],
  zoom: 2,
});

export async function waitForMap() {
  if (map.loaded()) return;

  await new Promise((resolve) => map.once("load", resolve));
}

export function clearLayer(id = "arcgis") {
  const layers = [`${id}-fill`, `${id}-line`, `${id}-circle`, `${id}-symbol`];

  for (const layer of layers) {
    if (map.getLayer(layer)) {
      map.removeLayer(layer);
    }
  }

  if (map.getSource(id)) {
    map.removeSource(id);
  }
}

export function addGeoJSON(data, id = "arcgis") {
  clearLayer(id);

  map.addSource(id, {
    type: "geojson",
    data,
  });

  // Polygon fill
  map.addLayer({
    id: `${id}-fill`,
    type: "fill",
    source: id,
    filter: ["==", "$type", "Polygon"],
    paint: {
      "fill-color": "#0080ff",
      "fill-opacity": 0.35,
    },
  });

  // Lines
  map.addLayer({
    id: `${id}-line`,
    type: "line",
    source: id,
    filter: ["any", ["==", "$type", "Polygon"], ["==", "$type", "LineString"]],
    paint: {
      "line-color": "#0055ff",
      "line-width": 2,
    },
  });

  // Points
  map.addLayer({
    id: `${id}-circle`,
    type: "circle",
    source: id,
    filter: ["==", "$type", "Point"],
    paint: {
      "circle-radius": 5,
      "circle-color": "#ff3333",
      "circle-stroke-width": 1,
      "circle-stroke-color": "#ffffff",
    },
  });

  const bbox = turf.bbox(data);

  map.fitBounds(
    [
      [bbox[0], bbox[1]],
      [bbox[2], bbox[3]],
    ],
    {
      padding: 40,
      maxZoom: 17,
    },
  );
}
