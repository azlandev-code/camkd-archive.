import { client } from "./sanity";
import { CAMKDProject } from "../types/archive"; // Sesuaikan path jika folder types Anda di root

export async function getAllProjects(): Promise<CAMKDProject[]> {
  const query = `*[_type == "project"] | order(year desc) {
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

// Tambahkan fungsi ini di bawah getAllProjects yang sudah ada di src/lib/queries.ts

export async function getProjectBySlug(slug: string): Promise<CAMKDProject | null> {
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