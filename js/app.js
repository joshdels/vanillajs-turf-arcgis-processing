import { fetchArcGISLayer } from "./fetch.js";
import { map, addGeoJSON } from "./map.js";
import { downloadGeoJSON, downloadCSV } from "./downloadFile.js";

const viewButton = document.getElementById("view");
const urlPath = document.getElementById("url");
const downloadGeojson = document.getElementById("geojson");
const downloadCsv= document.getElementById("csv")

let data = null;

viewButton.addEventListener("click", async () => {
  try {
    const geojson = await fetchArcGISLayer(urlPath.value.trim());

    if (!map.isStyleLoaded()) {
      await new Promise((resolve) => map.once("load", resolve));
    }

    data = geojson;

    addGeoJSON(geojson);

    const bounds = geojson.features.reduce((bounds, feature) => {
      const coords = feature.geometry.coordinates.flat(Infinity);

      for (let i = 0; i < coords.length; i += 2) {
        bounds.extend([coords[i], coords[i + 1]]);
      }

      return bounds;
    }, new maplibregl.LngLatBounds());

    map.fitBounds(bounds, {
      padding: 40,
    });
  } catch (err) {
    console.error(err);
  }
});

downloadGeojson.addEventListener("click", async () => {
  try {
    downloadGeoJSON(data);
  } catch (err) {
    console.error(err);
  }
});

downloadCsv.addEventListener("click", async() => {
  try {
    downloadCSV(data)
  } catch (err) {
    console.log(err)
  }
})

