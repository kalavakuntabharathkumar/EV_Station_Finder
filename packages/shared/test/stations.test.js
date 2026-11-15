import test from "node:test";
import assert from "node:assert/strict";
import { seedStations, filterStations, updateStation } from "../src/index.js";

test("seed data contains forty stations", () => {
  assert.equal(seedStations.length, 40);
});

test("connector and availability filters can be combined", () => {
  const result = filterStations(seedStations, { connector: "CCS2", availability: "Available" });
  assert.ok(result.length > 0);
  assert.ok(result.every((station) => station.connector === "CCS2" && station.available));
});

test("station update only changes the matching item", () => {
  const changed = updateStation(seedStations, { ...seedStations[0], name: "Updated name" });
  assert.equal(changed[0].name, "Updated name");
  assert.equal(changed[1].name, seedStations[1].name);
});
