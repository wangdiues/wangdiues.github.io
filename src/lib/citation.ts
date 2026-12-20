import type { CollectionEntry } from "astro:content";

type Publication = CollectionEntry<"publications">;
type CaseStudy = CollectionEntry<"case-studies">;

export function formatCitation(pub: Publication): string {
  const { title, authors, venue, year, status, doi } = pub.data;
  let citation = `${authors} (${year}). ${title}. ${venue}.`;
  if (status === "under-review") citation += " [Manuscript under review]";
  if (status === "in-preparation") citation += " [Manuscript in preparation]";
  if (doi) citation += ` https://doi.org/${doi}`;
  return citation;
}

/** The DOI resolver, unless `external` names the article page (e.g. a DOI not registered yet). */
export function publisherUrl(pub: Publication): string | undefined {
  const { doi, external } = pub.data;
  return external ?? (doi ? `https://doi.org/${doi}` : undefined);
}

/** Highwire tags read by Google Scholar; peer-reviewed papers only. */
export function scholarTags(pub: Publication, site: URL): [string, string][] {
  const { title, authors, date, venue, doi, pdf, status } = pub.data;
  if (status !== "published") return [];
  const tags: [string, string][] = [["citation_title", title]];
  for (const author of splitAuthors(authors)) {
    if (author !== "et al") tags.push(["citation_author", author]);
  }
  tags.push([
    "citation_publication_date",
    date.toISOString().slice(0, 10).replaceAll("-", "/"),
  ]);
  // Venue format: "Journal Name 13(1), 14–36"
  const match = venue.match(/^(.+?) (\d+)\((\d+)\)(?:, (\d+)[–-](\d+))?$/);
  tags.push(["citation_journal_title", match?.[1] ?? venue]);
  if (match) {
    tags.push(["citation_volume", match[2]], ["citation_issue", match[3]]);
    if (match[4]) {
      tags.push(["citation_firstpage", match[4]], ["citation_lastpage", match[5]]);
    }
  }
  if (doi) tags.push(["citation_doi", doi]);
  if (pdf) tags.push(["citation_pdf_url", new URL(pdf, site).href]);
  return tags;
}

export function splitAuthors(authors: string): string[] {
  return authors.replace(/\s+et al\.?$/, "")
    .split(/,\s*|\s+&\s+/)
    .map((a) => a.trim().replace(/\.$/, ""))
    .filter(Boolean);
}

export function relatedCaseStudies(
  pub: Publication,
  studies: CaseStudy[]
): CaseStudy[] {
  return studies
    .filter((study) => {
      const haystack = `${study.data.title} ${study.data.region} ${
        study.data.focus
      } ${study.data.impact} ${study.data.methods.join(" ")}`.toLowerCase();
      return pub.data.tags.some((tag) => {
        const key = tag.toLowerCase().split(/[\s–-]/)[0];
        return key.length > 3 && haystack.includes(key);
      });
    })
    .slice(0, 2);
}
