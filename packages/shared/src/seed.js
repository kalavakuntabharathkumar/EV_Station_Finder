export const seedStations = Array.from({ length: 40 }, (_, index) => ({
  id: `station-${index + 1}`,
  name: ["GreenCharge Hub", "VoltPoint", "City Plug", "ChargeLane", "EcoDrive Station", "PowerStop", "Urban Watt", "FastCurrent"][index % 8] + (index >= 8 ? ` ${Math.floor(index / 8) + 1}` : ""),
  city: ["Bengaluru", "Hyderabad", "Chennai", "Pune"][index % 4],
  address: `${12 + (index % 20)} Main Road`,
  connector: ["CCS2", "CHAdeMO", "Type 2"][index % 3],
  available: index % 4 !== 1,
  chargingSpeed: [7, 22, 50, 120][index % 4],
  pricePerKwh: [12, 14, 16, 18][index % 4]
}));
