function validateGeoJSON(geojson) {
  if (!geojson) {
    alert("No data available. Please load a layer first.");
    return false;
  }

  if (geojson.type !== "FeatureCollection") {
    alert("Invalid GeoJSON data.");
    return false;
  }

  if (!Array.isArray(geojson.features) || geojson.features.length === 0) {
    alert("The layer contains no features to download.");
    return false;
  }

  return true;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}

export function downloadGeoJSON(geojson) {
  if (!validateGeoJSON(geojson)) return;

  const blob = new Blob([JSON.stringify(geojson, null, 2)], {
    type: "application/geo+json",
  });

  downloadBlob(blob, "arcgis_export.geojson");
}

export function downloadCSV(geojson) {
  if (!validateGeoJSON(geojson)) return;

  const propertyNames = [
    ...new Set(
      geojson.features.flatMap((feature) =>
        Object.keys(feature.properties || {}),
      ),
    ),
  ];

  const headers = [...propertyNames, "geometry_type", "geometry"];

  const escape = (value) => {
    if (value === null || value === undefined) return "";
    return `"${String(value).replace(/"/g, '""')}"`;
  };

  const rows = geojson.features.map((feature) => {
    const values = propertyNames.map((key) =>
      escape(feature.properties?.[key]),
    );

    values.push(escape(feature.geometry?.type));
    values.push(escape(JSON.stringify(feature.geometry)));

    return values.join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8",
  });

  downloadBlob(blob, "arcgis_export.csv");
}
