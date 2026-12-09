import test from "node:test";
import assert from "node:assert/strict";
import { groupEvents } from "../scripts/events.mjs";
import nunjucks from "nunjucks";
const event = {
  title: "Evento de teste",
  start: "2026-12-20T19:00:00-03:00",
  dateLabel: "20 de dezembro, às 19h",
  location: "Local confirmado",
  url: "https://example.org/evento",
  source: "https://example.org/fonte",
};

test("a agenda mantém um evento antigo visível depois da mudança de data", () => {
  const events = groupEvents(
    [{ ...event, start: "2023-01-01T19:00:00-03:00" }],
    new Date("2026-12-09T12:00:00-03:00"),
  );
  const template = nunjucks.configure("templates", { autoescape: true });
  const html = template.render("views/agenda.njk", {
    events,
    site: { instagram: "https://www.instagram.com/coletivo.artecruz/" },
  });
  assert.match(html, /Evento de teste/);
});
test("agenda separa eventos futuros e arquivo e ordena cronologicamente", () => {
  const result = groupEvents(
    [{ ...event, start: "2026-01-01T19:00:00-03:00" }, event],
    new Date("2026-12-08T12:00:00-03:00"),
  );
  assert.equal(result.upcoming.length, 1);
  assert.equal(result.archive.length, 1);
  assert.equal(result.upcoming[0].start, event.start);
});
test("agenda recusa data sem fuso, local vazio e URL insegura", () => {
  for (const bad of [
    { start: "2026-12-20T19:00:00" },
    { location: "" },
    { url: "javascript:alert(1)" },
  ])
    assert.throws(() => groupEvents([{ ...event, ...bad }]));
});
