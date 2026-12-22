export const SITE_NAME = "West Sacramento Futbol Club";
export const SITE_URL = "https://westsacramentofc.org";

type MetaEntry = {
  title: string;
  description: string;
};

// One entry per route. The build writes an HTML file for each, so shared links
// show the right title and description in chat apps and search results.
export const pageMeta: Partial<Record<string, MetaEntry>> = {
  "/": {
    title: SITE_NAME,
    description: "Competitive youth soccer in West Sacramento for girls and boys U9 through U19. Coaches, fees, fields, tryouts and club information.",
  },
  "/about": {
    title: `About | ${SITE_NAME}`,
    description: "Learn about West Sacramento FC: who we are, our values, and our Board of Directors.",
  },
  "/coaches": {
    title: `Coaches | ${SITE_NAME}`,
    description: "2026/2027 season coaching roster for West Sacramento FC competitive teams.",
  },
  "/agm": {
    title: `2027 AGM & Board Election | ${SITE_NAME}`,
    description: "West Sacramento FC 2027 Annual General Meeting and first Board of Directors election: meeting details, open seats, key dates, and who can vote.",
  },
  "/tryouts": {
    title: `Tryouts | ${SITE_NAME}`,
    description: "West Sacramento FC tryout dates and registration for the 2027/2028 season, for boys and girls U8 through U19.",
  },
  "/fees": {
    title: `Fees | ${SITE_NAME}`,
    description: "Registration fee, payment plan, team fee expectations, and uniform kit details for the 2026/2027 season.",
  },
  "/fields": {
    title: `Fields | ${SITE_NAME}`,
    description: "Field information and documents for West Sacramento Futbol Club activities.",
  },
  "/code-of-conduct": {
    title: `Code of Conduct | ${SITE_NAME}`,
    description: "Review the official West Sacramento Futbol Club code of conduct.",
  },
};

export const notFoundMeta: MetaEntry = {
  title: `Page Not Found | ${SITE_NAME}`,
  description: "The page you are looking for does not exist on the West Sacramento Futbol Club site.",
};
