/**
 * Add or edit projects here — each entry is shown on the Projects page.
 */
export type Project = {
  title: string;
  description: string;
  tech: string[];
  /** Live demo URL */
  link?: string;
  /** Source / repo URL */
  source?: string;
};

export const projects: Project[] = [
  {
    title: "RealEstate — AL IQBAL ASSOCIATES",
    description:
      "A real estate website for finding premium property listings in Pakistan. Includes an About section, featured properties area, and quick contact links so visitors can get in touch immediately.",
    tech: ["Real Estate", "Responsive UI", "Landing Pages"],
    link: "https://al-iqbal-associate.vercel.app/",
  },
  {
    title: "Groom & Glam — Salon & Spa",
    description:
      "Premium salon and spa website for men & women. Features a clean hero section, About story, price list pages, locations, and a contact call-to-action. Built to look elegant on both mobile and desktop.",
    tech: ["Salon & Spa", "Responsive UI", "Modern Web Design"],
    link: "https://groomandglam.vercel.app/",
  },
  {
    title: "Fitness World Gym",
    description:
      "A gym website focused on scheduling, pricing, and member engagement. Includes Home/About sections, working hours, pricing plans for different training types, and contact details to help people join quickly.",
    tech: ["Gym Website", "Responsive UI", "Pricing Pages"],
    link: "https://fitness-world-gym-vert.vercel.app/",
  },
  {
    title: "Ali-raza-portfolio",
    description:
      "A personal portfolio website with a modern layout aimed at showcasing work and skills. Designed for fast navigation between sections and a clean visual presentation.",
    tech: ["Portfolio", "Responsive UI", "Personal Branding"],
    link: "https://ali-portfolio-beryl.vercel.app/",
  },
];
