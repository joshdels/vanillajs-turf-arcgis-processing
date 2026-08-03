/**
 * Fetches any ArcGIS FeatureServer or MapServer as GeoJSON.
 */
export async function fetchArcGISLayer(inputUrl) {
  try {
    if (!inputUrl.trim()) {
      throw new Error("Please enter an ArcGIS FeatureServer or MapServer URL.");
    }

    let layerUrl = inputUrl.trim().replace(/\/$/, "");

    // If the user pasted the service instead of a layer,
    // discover the first layer automatically.
    if (/\/(FeatureServer|MapServer)$/i.test(layerUrl)) {
      const metadataResponse = await fetch(`${layerUrl}?f=pjson`);

      if (!metadataResponse.ok) {
        throw new Error("Unable to access the ArcGIS service.");
      }

      const metadata = await metadataResponse.json();

      if (metadata.error) {
        throw new Error(metadata.error.message);
      }

      if (!metadata.layers || metadata.layers.length === 0) {
        throw new Error("This service contains no queryable layers.");
      }

      layerUrl += `/${metadata.layers[0].id}`;
    }

    const queryUrl =
      `${layerUrl}/query?` +
      new URLSearchParams({
        where: "1=1",
        outFields: "*",
        returnGeometry: "true",
        f: "geojson",
      });

    const response = await fetch(queryUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch features from the ArcGIS service.");
    }

    const geojson = await response.json();

    if (geojson.error) {
      throw new Error(geojson.error.message);
    }

    if (geojson.type !== "FeatureCollection") {
      throw new Error("The ArcGIS service did not return valid GeoJSON.");
    }

    return geojson;
  } catch (err) {
    alert(err.message, "Please check the source of the ArcGIS Feature Layer");
    throw err;
  }
}
