import { Source } from "../types/source";

function nowISO(): string {
  return new Date().toISOString();
}

const defaultSources: Source[] = [
  {
    id: "lemonde",
    name: "Le Monde",
    rssUrl: "https://www.lemonde.fr/rss/une.xml",
    enabled: true,
    createdAt: nowISO(),
    updatedAt: nowISO()
  },
  {
    id: "vingtminutes",
    name: "20 Minutes",
    rssUrl: "http://www.20minutes.fr/rss/une.xml",
    enabled: true,
    createdAt: nowISO(),
    updatedAt: nowISO()
  },
  {
    id: "lesechos",
    name: "Les Échos",
    rssUrl: "http://syndication.lesechos.fr/rss/rss_france.xml",
    enabled: true,
    createdAt: nowISO(),
    updatedAt: nowISO()
  },
  {
    id: "lefigaro",
    name: "Le Figaro",
    rssUrl: "https://www.lefigaro.fr/rss/figaro_actualites.xml",
    enabled: true,
    createdAt: nowISO(),
    updatedAt: nowISO()
  }
];

let sources: Source[] = [...defaultSources];

function generateId(): string {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 8)
  );
}

export function getSources(): Source[] {
  return sources;
}

export function addSource(input: {
  name: string;
  rssUrl: string;
  enabled?: boolean;
}): Source {
  const date = nowISO();
  const src: Source = {
    id: generateId(),
    name: input.name.trim(),
    rssUrl: input.rssUrl.trim(),
    enabled: input.enabled ?? true,
    createdAt: date,
    updatedAt: date
  };
  sources.push(src);
  return src;
}

export function updateSource(
  id: string,
  changes: Partial<Pick<Source, "name" | "rssUrl" | "enabled">>
): Source | null {
  const idx = sources.findIndex((s) => s.id === id);
  if (idx === -1) return null;

  const current = sources[idx];
  const updated: Source = {
    ...current,
    ...changes,
    name: changes.name !== undefined ? changes.name.trim() : current.name,
    rssUrl:
      changes.rssUrl !== undefined
        ? changes.rssUrl.trim()
        : current.rssUrl,
    updatedAt: nowISO()
  };

  sources[idx] = updated;
  return updated;
}

export function deleteSource(id: string): boolean {
  const before = sources.length;
  sources = sources.filter((s) => s.id !== id);
  return sources.length < before;
}
