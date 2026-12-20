export const SOCIAL = [
  {
    label: "Email",
    value: "wangdiues@gmail.com",
    href: "mailto:wangdiues@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "/in/wangdiues",
    href: "https://www.linkedin.com/in/wangdiues/",
  },
  {
    label: "ORCID",
    value: "0009-0007-7726-1742",
    href: "https://orcid.org/0009-0007-7726-1742",
  },
  {
    label: "GitHub",
    value: "@wangdiues",
    href: "https://github.com/wangdiues",
  },
  {
    label: "ResearchGate",
    value: "Wangdi",
    href: "https://www.researchgate.net/profile/Wangdi-Wangdi-3",
  },
];

/** The same site is published on three hosts; GitHub Pages is the canonical one. */
export const SITE_HOSTS = [
  { label: "GitHub", href: "https://wangdiues.github.io/" },
  { label: "Netlify", href: "https://wangdiues.netlify.app/" },
  { label: "GitLab", href: "https://wangdiues-github-io-127c51.gitlab.io/" },
];

export type Repository = {
  name: string;
  description: string;
  title?: string;
  demo?: string;
  language?: string;
};

export const GITHUB_PROFILE = "https://github.com/wangdiues";

export const REPOSITORIES: Repository[] = [
  { name: 'forest_fire_burn_severity', title: 'Forest fire burn severity', description: 'Map the 2023 Mewang fire in seven notebooks using Python, R and QGIS. Results are provisional pending field checks.', demo: 'https://wangdiues.github.io/forest_fire_burn_severity/' },
  { name: 'Thimphu-WUI-Workshop', title: 'Bhutan wildland–urban interface', description: 'Map the boundary between settlements and wildland using Thimphu as a worked example in RStudio.', demo: 'https://wangdiues.github.io/Thimphu-WUI-Workshop/' },
  { name: 'lulc-mapping-training', title: 'Land cover mapping', description: 'A Bhutan course on satellite composites, classification and area estimates with Google Earth Engine.', demo: 'https://wangdiues.github.io/lulc-mapping-training/' },
  { name: 'advanced-camera-trap-analytics', title: 'WildCount Learning Lab', description: 'Twenty modules on managing camera-trap records and analysing ecological data.', demo: 'https://wangdiues.github.io/advanced-camera-trap-analytics/' },
  { name: 'quantEcolWorkshop', title: 'Quantitative ecology workshop', description: 'Workshop repository for quantitative ecology.' },
  { name: 'layguel360-v0', title: 'Layguel 360', description: 'A Next.js project management platform for public-sector teams.' },
  {
    name: "camtrap_ecology_analytics",
    description:
      "Reproducible R pipeline for camera-trap community ecology in South-Central Bhutan — occupancy modelling, diel activity, spatial disturbance, and community structure across 15 analysis stages.",
    language: "R",
  },
  {
    name: "elephant_movement_ecology",
    description:
      "Movement ecology analysis pipeline for elephant tracking, habitat use, resource selection, and conflict risk modelling.",
    language: "Python",
  },
  {
    name: "Elephas_maximus_SDM_Project_v4",
    description:
      "Species distribution modelling pipeline for Asian elephants in Bhutan under CMIP6 climate-change scenarios.",
    language: "R",
  },
  {
    name: "forest-carbon-modelling-climate-change-scenarios",
    description:
      "Forest carbon stock modelling and climate-change scenario analysis using Google Earth Engine, NFI data, and ensemble machine learning.",
    language: "Python",
  },
  {
    name: "Bhutan_Forest_Stratification",
    description:
      "Forest stratification and vertical zonation analysis across environmental gradients using National Forest Inventory data.",
    language: "Python",
  },
  {
    name: "BhutanBioClims",
    description:
      "Processing pipeline and metadata for 250 m bioclimatic variables (BIO1–BIO19) computed for Bhutan from CMIP6 climate projections.",
    language: "HTML",
  },
  {
    name: "Vegetation_Ecology",
    description:
      "Analysis pipeline for vegetation community data — trees, shrubs, herbs, and regeneration — with environmental correlates.",
    language: "R",
  },
  {
    name: "EII_Bhutan_Protected_Areas",
    description:
      "Reproducible analysis of Ecosystem Integrity Index patterns across Bhutan's protected-area network.",
    language: "Python",
  },
  {
    name: "bhutan-nwfp-platform",
    description:
      "Web marketplace and management platform for Bhutan's non-wood forest product sector.",
    language: "HTML",
  },
  {
    name: "men201-forest-mensuration",
    description:
      "MEN 201 Forest Mensuration teaching materials — seven decks, 343 slides for BSc Forestry at the College of Natural Resources.",
    language: "HTML",
  },
  {
    name: "Bhutan_HFLD_Readiness_Training",
    description:
      "Training materials supporting Bhutan's High Forest Cover, Low Deforestation (HFLD) readiness.",
  },
];

export const FIELD_METHODS = [
  "Camera-trap surveys",
  "Occupancy modelling",
  "Species distribution modelling",
  "Forest inventory",
  "Climate vulnerability assessment",
  "Human–wildlife coexistence planning",
];

export const PLATFORMS = [
  "R",
  "Python",
  "QGIS",
  "ArcGIS",
  "Google Earth Engine",
  "MaxEnt",
  "MODIS / Sentinel",
  "GEDI",
];
