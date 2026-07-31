export interface CAMKDProject {
  _id: string;
  title: string;
  slug: { current: string };
  year: number;
  releaseDate: string;
  subheading: string;
  medium: string[];
  taglineDropdown: string;
  category: "Short Video" | "Design Graphic" | "Cerita Pendek";
  galleryImages: Array<{
    asset: {
      _ref: string;
      url: string;
    };
    alt?: string;
  }>;
  mainConcept: string;
  themes: string[];
  visualPrinciples: string;
  narrativePrinciples: string;
}
