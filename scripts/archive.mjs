export function prepareArchive(records, editorial) {
  const ids = new Set();
  return records
    .map((record) => {
      if (!/^[A-Za-z0-9_-]+$/.test(record.id) || ids.has(record.id))
        throw new Error("Identificador de publicação inválido ou duplicado");
      ids.add(record.id);
      const [title, category, summary] = editorial[record.id] || [];
      if (!title || !category || !summary || !record.metadata)
        throw new Error(`Publicação sem revisão editorial: ${record.id}`);
      const date = new Date(record.dateLabel);
      if (!Number.isFinite(date.getTime()))
        throw new Error(`Data de postagem inválida: ${record.id}`);
      const author =
        record.metadata.match(/comments - (.*?) on /)?.[1] || "Perfil oficial";
      return {
        ...record,
        title,
        category,
        summary,
        excerpt: (record.caption || "")
          .trim()
          .split(/\s+/)
          .slice(0, 12)
          .join(" "),
        excerptTruncated:
          (record.caption || "").trim().split(/\s+/).length > 12,
        author,
        year: date.getUTCFullYear(),
        isoDate: date.toISOString().slice(0, 10),
        dateDisplay: new Intl.DateTimeFormat("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }).format(date),
        image:
          record.id === "CvawPLiJOkv"
            ? ""
            : `/media/instagram/${record.id}-640.webp`,
        thumb:
          record.id === "CvawPLiJOkv"
            ? ""
            : `/media/instagram/${record.id}-320.webp`,
      };
    })
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}
