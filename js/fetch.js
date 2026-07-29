export async function fetchArcGISLayer(layerUrl) {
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
    throw new Error("Unable to fetch layer");
  }

  return await response.json();
}
