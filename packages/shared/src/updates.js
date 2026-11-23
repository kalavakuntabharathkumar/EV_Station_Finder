export function updateStation(stations, updated) {
  return stations.map((station) => station.id === updated.id ? { ...updated } : station);
}
