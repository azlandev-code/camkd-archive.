export interface CAMKDProject {
  _id: string;
  title: string;
  slug: string;
  category: string; // Menggunakan string bebas agar mendukung kategori dinamis di Sanity & Navbar
  year: number;
  releaseDate?: string;
  subheading?: string;
  medium?: string[];
  taglineDropdown?: string;
  galleryImages?: Array<{
    asset: {
      _ref: string;
      url?: string;
    };
    alt?: string;
  }>;
  mainConcept?: string;
  themes?: string[];
  visualPrinciples?: string;
  narrativePrinciples?: string;
  externalLink?: string;
  externalLinkLabel?: string;
}
