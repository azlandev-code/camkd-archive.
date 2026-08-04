import { client } from "./sanity";
import { CAMKDProject } from "../types/archive";

export async function getAllProjects(): Promise<CAMKDProject[]> {
  // Mengubah urutan ke _createdAt desc agar karya paling baru di-publish berada di posisi pertama [0]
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
    narrativePrinciples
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
    narrativePrinciples
  }`;

  const project = await client.fetch(query, { slug });
  return project || null;
}
