import assert from "node:assert/strict";
import { test } from "node:test";
import { fridayStatus } from "../shared/delight.js";

// Real dates: 31/12/2027 is a Friday (The Last Push). / Fechas reales: el 31/12/2027 es viernes.
const at = (iso) => new Date(iso);

test("17:59 on a Friday is the moment / el viernes a las 17:59 es el momento", () => {
  const status = fridayStatus(at("2027-12-31T17:59:00"));
  assert.equal(status.alarm, true);
  assert.match(status.en, /17:59/);
});

test("Friday afternoon raises the alarm / el viernes por la tarde salta la alarma", () => {
  assert.equal(fridayStatus(at("2027-12-31T15:00:00")).alarm, true);
  assert.equal(fridayStatus(at("2027-12-31T23:30:00")).alarm, true);
  assert.equal(fridayStatus(at("2027-12-31T09:00:00")).alarm, false);
});

test("other days count down to Friday / el resto de días cuentan hasta el viernes", () => {
  assert.match(fridayStatus(at("2027-12-30T10:00:00")).en, /in 1 day\./); // Thursday
  assert.match(fridayStatus(at("2027-12-30T10:00:00")).es, /en 1 día\./);
  assert.match(fridayStatus(at("2027-12-27T10:00:00")).en, /in 4 days/); // Monday
  assert.match(fridayStatus(at("2028-01-01T10:00:00")).en, /in 6 days/); // Saturday
});
