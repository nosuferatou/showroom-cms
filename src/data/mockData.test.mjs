import assert from "node:assert/strict";
import { featuredVehicles, latestNews } from "./mockData.ts";

assert.strictEqual(featuredVehicles.length, 10, "featuredVehicles should have 10 items");
assert.strictEqual(latestNews.length, 3, "latestNews should have 3 items");

const cars = featuredVehicles.filter((v) => v.category === "car");
const bikes = featuredVehicles.filter((v) => v.category === "motorcycle");
assert.ok(cars.length > 0 && bikes.length > 0, "Must contain both cars and motorcycles");

console.log("mockData assertions passed successfully");
