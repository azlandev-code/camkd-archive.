import { client } from "./sanity";
import { CAMKDProject } from "../types/archive";

export async function getAllProjects(): Promise<CAMKDProject[]> {
  const query = `*[_type == "project"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    year,
    releaseDate,
    subheading,
    taglineDropdown,
    galleryImages,
    mainConcept,
    themes,
    visualPrinciples,
    narrativePrinciples,
    externalLink,
    externalLinkLabel
  }`;

  const projects = await client.fetch(query);
  return projects;
}

export async function getProjectBySlug(
  slug: string,
): Promise<CAMKDProject | null> {
  const query = `*[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    year,
    releaseDate,
    subheading,
    taglineDropdown,
    galleryImages,
    mainConcept,
    themes,
    visualPrinciples,
    narrativePrinciples,
    externalLink,
    externalLinkLabel
  }`;

  const project = await client.fetch(query, { slug });
  return project || null;
}
