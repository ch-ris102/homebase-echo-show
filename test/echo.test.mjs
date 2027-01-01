import test from "node:test";
import assert from "node:assert/strict";
import { findPowerCard, liveState, fillLevel, echoForm, numeric, isNight, smoothPath, weatherIcon } from "../src/echo.js";
test("findet die Power-Flow-Karte in Abschnitten", () => {
  const card = { type: "custom:homebase-power-flow", roof1: { entity: "sensor.a" } };
  assert.equal(findPowerCard({ views: [{ cards: [{ type: "markdown" }] }, { sections: [{ cards: [{ type: "vertical-stack", cards: [card] }] }] }] }), card);
  assert.equal(findPowerCard({ views: [] }), null); assert.equal(findPowerCard(null), null);
});
test("Bewegungssensor: feste Dauer ab Bewegung, auch wenn er lange auf an bleibt", () => {
  const m = {}, s = (state, lastMotion) => ({ entity_id: "binary_sensor.b", state, attributes: { lastMotion } });
  assert.equal(liveState(m, s("off"), 1000, 60e3), false);
  assert.equal(liveState(m, s("on", 1), 2000, 60e3), true);
  assert.equal(liveState(m, s("on", 1), 61e3, 60e3), true);
  assert.equal(liveState(m, s("on", 1), 63e3, 60e3), false);
  assert.equal(liveState(m, s("on", 2), 64e3, 60e3), true); // neue Bewegung
  assert.equal(liveState({}, s("on", 1), 1000, 60e3), false); // alter Zustand beim Laden
  const n = { seen: "off" }; let last = 0;
  for (let k = 1; k < 400; k++) { if (!liveState(n, s("on", Math.floor(k / 10)), k * 1000, 60e3)) break; last = k; }
  assert.ok(last <= 181, String(last));
});
test("Nacht, Kurve, Symbole", () => {
  const R = "2027-01-02T06:50:00Z", S = "2027-01-01T15:20:00Z", at = (h) => Date.parse(`2027-01-01T${h}:00Z`);
  assert.deepEqual(["03:00", "08:00", "15:00", "16:00", "23:00"].map((h) => isNight(at(h), R, S)), [true, false, false, true, true]);
  assert.equal(isNight(0), false);
  assert.match(smoothPath([[0, 1], [10, 2]]), /^M0\.0 1\.0C/);
  for (const c of ["sunny", "clear-night", "partlycloudy", "cloudy", "fog", "rainy", "pouring", "snowy", "snowy-rainy", "hail", "lightning", "lightning-rainy", "windy", "windy-variant", "exceptional", "unbekannt"])
    assert.ok(!/NaN|undefined/.test(weatherIcon(c, true) + weatherIcon(c)), c);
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
