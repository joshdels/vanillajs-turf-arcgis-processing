import { fetchArcGISLayer } from "./fetch.js";

const url =
  "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Wildfire/FeatureServer/2";

const geojson = await fetchArcGISLayer(url);

console.log(geojson)

// map.on("load", () => {
//   map.addSource("wildfire", {
//     type: "geojson",
//     data: geojson,
//   });

//   map.addLayer({
//     id: "wildfire-fill",
//     type: "fill",
//     source: "wildfire",
//     paint: {
//       "fill-color": "#ff6600",
//       "fill-opacity": 0.5,
//     },
//   });
// });
