export function filterStations(stations, filters = {}) {
  const { connector = "All", availability = "All", search = "" } = filters;
  const term = search.trim().toLowerCase();
  return stations.filter((station) => {
    const connectorMatches = connector === "All" || station.connector === connector;
    const availabilityMatches = availability === "All" ||
      (availability === "Available" ? station.available : !station.available);
    const searchMatches = !term ||
      `${station.name} ${station.city} ${station.address}`.toLowerCase().includes(term);
    return connectorMatches && availabilityMatches && searchMatches;
  });
}
