export type ProjectCategory =
  | "Kitchen"
  | "Bedroom"
  | "Office"
  | "Living room"
  | "Urban residence"
  | "Residence";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  style: string;
  year: string;
  area: string;
  description: string;
  heroImage: string;
  aspectRatio: number;
  images: string[];
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "Kitchen",
  "Bedroom",
  "Office",
  "Living room",
  "Urban residence",
  "Residence",
];

export const portfolio: Project[] = [
  {
    slug: "slate-pine-kitchen",
    title: "Slate & Pine Kitchen",
    category: "Kitchen",
    style: "Contemporary Scandinavian",
    year: "2026",
    area: "24 m²",
    description:
      "An intimate kitchen that combines ash wood, slate surfaces, and quiet architectural details for a refined everyday ritual.",
    heroImage: "/images/kitchen/kitchen-1.jpg",
    aspectRatio: 1.5,
    images: ["/images/kitchen/kitchen-1.jpg"],
  },
  {
    slug: "noir-atelier-bedroom",
    title: "Noir Atelier Bedroom",
    category: "Bedroom",
    style: "Soft Industrial",
    year: "2025",
    area: "18 m²",
    description:
      "A moody bedroom with tactile fabrics and ambient lighting that turns a private suite into a calm workshop for rest.",
    heroImage: "/images/bedroom/bedroom-1.jpg",
    aspectRatio: 1.5,
    images: [
      "/images/bedroom/bedroom-1.jpg",
      "/images/bedroom/bedroom-2.jpg",
    ],
  },
  {
    slug: "sunny-suite-bedroom",
    title: "Sunny Suite Bedroom",
    category: "Bedroom",
    style: "Minimal Organic",
    year: "2026",
    area: "20 m²",
    description:
      "Clean lines and natural light create a bedroom that feels spacious, soft, and quietly luxurious.",
    heroImage: "/images/bedroom/bedroom-3.jpg",
    aspectRatio: 1.5,
    images: [
      "/images/bedroom/bedroom-3.jpg",
      "/images/bedroom/bedroom-4.jpg",
    ],
  },
  {
    slug: "urban-atelier-office",
    title: "Urban Atelier Office",
    category: "Office",
    style: "Compact Executive",
    year: "2025",
    area: "12 m²",
    description:
      "A focused workspace layered with wood, glass, and city views for a productive atmosphere with refined comfort.",
    heroImage: "/images/office/office-1.jpg",
    aspectRatio: 1.5,
    images: ["/images/office/office-1.jpg"],
  },
  {
    slug: "emerald-avenue-living",
    title: "Emerald Avenue Living",
    category: "Living room",
    style: "Luxury Loft",
    year: "2026",
    area: "30 m²",
    description:
      "A living space with velvety green accents and sculptural lighting that feels cinematic without being theatrical.",
    heroImage: "/images/living-room/living-room-1.jpg",
    aspectRatio: 1.5,
    images: [
      "/images/living-room/living-room-1.jpg",
      "/images/living-room/living-room-2.jpg",
    ],
  },
  {
    slug: "atlas-residence",
    title: "Atlas Residence",
    category: "Urban residence",
    style: "Contemporary Urban Retreat",
    year: "2026",
    area: "145 m²",
    description:
      "A full residence project that merges city scale with warm, layered craftsmanship and elegant material contrasts.",
    heroImage: "/images/featured/featured.jpg",
    aspectRatio: 1.2,
    images: [
      "/images/featured/featured.jpg",
      "/images/featured/featured2.jpg",
    ],
    featured: true,
  },
  {
    slug: "grand-studio-residence",
    title: "Grand Studio Residence",
    category: "Residence",
    style: "Textured Contemporary",
    year: "2026",
    area: "180 m²",
    description:
      "A layered residence project built from every attached study image — soft materials, rich lighting, and quiet luxury across an expansive city home.",
    heroImage: "/images/big-project/big-project-01.jpg",
    aspectRatio: 1.4,
    images: [
      "/images/big-project/big-project-01.jpg",
      "/images/big-project/big-project-02.jpg",
      "/images/big-project/big-project-03.jpg",
      "/images/big-project/big-project-04.jpg",
      "/images/big-project/big-project-05.jpg",
      "/images/big-project/big-project-06.jpg",
      "/images/big-project/big-project-07.png",
      "/images/big-project/big-project-08.jpg",
      "/images/big-project/big-project-09.jpg",
      "/images/big-project/big-project-10.jpg",
    ],
  },
];

export const featuredProject = portfolio.find((project) => project.featured) ?? portfolio[0];

export function getProjectBySlug(slug?: string | string[]) {
  if (!slug) {
    return undefined;
  }

  const normalizedSlug = Array.isArray(slug) ? slug.join("/") : slug;
  const cleanedSlug = normalizedSlug.trim().toLowerCase();
  return portfolio.find((project) => project.slug.toLowerCase() === cleanedSlug);
}

export function getAllProjectSlugs() {
  return portfolio.map((project) => ({ slug: project.slug }));
}
