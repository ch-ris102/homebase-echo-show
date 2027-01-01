import test from "node:test";
import assert from "node:assert/strict";
import { findPowerCard, liveState, fillLevel, echoForm, numeric } from "../src/echo.js";
test("findet die Power-Flow-Karte in Abschnitten", () => {
  const card = { type: "custom:homebase-power-flow", roof1: { entity: "sensor.a" } };
  assert.equal(findPowerCard({ views: [{ cards: [{ type: "markdown" }] }, { sections: [{ cards: [{ type: "vertical-stack", cards: [card] }] }] }] }), card);
  assert.equal(findPowerCard({ views: [] }), null); assert.equal(findPowerCard(null), null);
});
test("Bewegungssensor: live bis hold nach Ende, höchstens 3 Minuten", () => {
  const m = {}, s = (state) => ({ entity_id: "binary_sensor.b", state });
  assert.equal(liveState(m, s("off"), 1000, 45e3), false);
  assert.equal(liveState(m, s("on"), 2000, 45e3), true);
  assert.equal(liveState(m, s("off"), 46e3, 45e3), true);
  assert.equal(liveState(m, s("off"), 48e3, 45e3), false);
  const n = {}; let last = 0;
  for (let t = 1000; t < 224e3; t += 1000) if (liveState(n, s("on"), t, 45e3)) last = t;
  assert.ok(last <= 1000 + 180e3 + 45e3);
});
test("Ereignis: nur neue Ereignisse lösen aus, nicht das alte beim Laden", () => {
  const t0 = Date.parse("2027-01-01T12:00:00Z"), m = {}, s = (iso) => ({ entity_id: "event.b", state: iso });
  assert.equal(liveState(m, s("2027-01-01T11:59:50Z"), t0, 45e3), false);
  assert.equal(liveState(m, s("2027-01-01T12:00:05Z"), t0 + 6e3, 45e3), true);
  assert.equal(liveState(m, s("2027-01-01T12:00:05Z"), t0 + 52e3, 45e3), false);
  assert.equal(liveState(m, s("unavailable"), t0 + 53e3, 45e3), false);
});
test("Füllgrad und Formular", () => {
  assert.equal(fillLevel(40, "%"), 0.4); assert.equal(fillLevel(1500, "kg", 6000), 0.25);
  assert.equal(fillLevel(1500, "kg"), null); assert.equal(fillLevel(null, "%"), null);
  const f = echoForm(); const walk = (l) => l.forEach((s) => (s.schema ? walk(s.schema) : assert.ok(f.computeLabel(s), s.name))); walk(f.schema);
});
test("Zahlenwerte", () => {
  assert.equal(numeric({ state: "2350.00" }), 2350);
  for (const state of ["unavailable", "unknown", "", "aus"]) assert.equal(numeric({ state }), null);
  assert.equal(numeric(undefined), null);
});
