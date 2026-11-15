export const CONNECTORS = ["CCS2", "CHAdeMO", "Type 2"];

export const seedStations = Array.from({ length: 40 }, (_, index) => ({
  id: `station-${index + 1}`,
  name: [
    "GreenCharge Hub", "VoltPoint", "City Plug", "ChargeLane",
    "EcoDrive Station", "PowerStop", "Urban Watt", "FastCurrent"
  ][index % 8] + (index >= 8 ? ` ${Math.floor(index / 8) + 1}` : ""),
  city: ["Bengaluru", "Hyderabad", "Chennai", "Pune"][index % 4],
  address: `${12 + (index % 20)} Main Road`,
  connector: CONNECTORS[index % CONNECTORS.length],
  available: index % 4 !== 1,
  chargingSpeed: [7, 22, 50, 120][index % 4],
  pricePerKwh: [12, 14, 16, 18][index % 4]
}));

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

export function updateStation(stations, updated) {
  return stations.map((station) => station.id === updated.id ? { ...updated } : station);
}
