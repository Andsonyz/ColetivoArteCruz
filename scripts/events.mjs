export function groupEvents(events, now = new Date()) {
  for (const event of events) {
    for (const key of [
      "title",
      "start",
      "dateLabel",
      "location",
      "url",
      "source",
    ]) {
      if (typeof event[key] !== "string" || !event[key].trim())
        throw new Error(`Evento sem ${key}`);
    }
    if (
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(
        event.start,
      ) ||
      !Number.isFinite(Date.parse(event.start))
    )
      throw new Error("Evento exige data ISO com fuso");
    for (const key of ["url", "source"])
      if (new URL(event[key]).protocol !== "https:")
        throw new Error("Evento exige URL HTTPS");
  }
  return {
    upcoming: events
      .filter((e) => Date.parse(e.start) >= now.getTime())
      .sort((a, b) => Date.parse(a.start) - Date.parse(b.start)),
    archive: events
      .filter((e) => Date.parse(e.start) < now.getTime())
      .sort((a, b) => Date.parse(b.start) - Date.parse(a.start)),
  };
}
