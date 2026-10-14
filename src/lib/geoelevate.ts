export const geo = {
  legalName: "IntelliAfrica GeoElevate (Pty) Ltd",
  parent: "IntelliAfrica",
  line: "Drones | GIS | Spatial solutions",
  heroKicker: "Drones  |  GIS  |  Asset Management  |  Mapping  |  Training  |  Enterprise Solutions",
  heroTitleBefore: "Spatial Intelligence for a Safer,",
  heroTitleAccent: "Smarter",
  heroTitleAfter: "and More Resilient South Africa",
  heroLead:
    "We deliver end-to-end geospatial solutions that combine drone innovation, Esri ArcGIS expertise and sector-specific knowledge to help government and industry plan, build, manage and sustain critical infrastructure.",
  trusted: "Trusted by Government & Industry",
  trustedNote: "Provincial Government · Municipal Government · State-Owned Entities",
};

export const capabilities = [
  { href: "/services#drone-mapping", label: "Drone Mapping & Inspections", icon: "drone" },
  { href: "/services#gis-enterprise", label: "GIS & Enterprise Spatial Systems", icon: "enterprise" },
  { href: "/services#utility-network", label: "Utility Network & Asset Management", icon: "network" },
  { href: "/services#water", label: "Water & Sanitation GIS Solutions", icon: "water" },
  { href: "/services#environment", label: "Environmental & Land Management", icon: "leaf" },
  { href: "/training", label: "Esri Training & Certification", icon: "book" },
  { href: "/services#licensing", label: "GIS Licensing & Support", icon: "gear" },
];

export const trustedAudiences = [
  { label: "Municipalities", icon: "city" },
  { label: "Water Boards", icon: "drop" },
  { label: "Provincial Government", icon: "gov" },
  { label: "State Owned Entities", icon: "soe" },
  { label: "Infrastructure & Utilities", icon: "infra" },
  { label: "Environmental Agencies", icon: "tree" },
  { label: "Mining & Energy", icon: "mine" },
  { label: "Private Sector", icon: "private" },
];

export const sectors = [
  {
    slug: "infrastructure",
    title: "Infrastructure & Asset Management",
    image: "/images/geo/ge-infrastructure.jpg",
    summary:
      "Registers, condition, maintenance and replacement planning for roads, plant and municipal assets.",
  },
  {
    slug: "water",
    title: "Water & Sanitation",
    image: "/images/geo/ge-water.jpg",
    summary:
      "Network GIS, telemetry-ready views, leak-risk mapping and water-demand intelligence.",
  },
  {
    slug: "planning",
    title: "Urban & Rural Planning",
    image: "/images/geo/ge-urban.jpg",
    summary:
      "Spatial targeting, land-use change, addressing and integrated development evidence.",
  },
  {
    slug: "environment",
    title: "Environmental Management",
    image: "/images/geo/ge-environment.jpg",
    summary:
      "Sensitivity mapping, biodiversity interfaces, flood and drought monitoring.",
  },
  {
    slug: "mining",
    title: "Mining & Energy",
    image: "/images/geo/ge-mining.jpg",
    summary:
      "Site reconnaissance, haul-road and plant inspections, corridor and risk mapping.",
  },
  {
    slug: "disaster",
    title: "Disaster Risk & GIS",
    image: "/images/geo/ge-drones.jpg",
    summary:
      "Flood extents, trafficability, incident maps and after-action spatial reporting.",
  },
  {
    slug: "land",
    title: "Land Administration",
    image: "/images/geo/ge-field.jpg",
    summary:
      "Parcels, cadastral overlays, field capture and land-reform spatial targeting support.",
  },
  {
    slug: "smart-cities",
    title: "Smart Cities & Digital Twins",
    image: "/images/geo/ge-hero.jpg",
    summary:
      "Web GIS, dashboards, IoT overlays and digital-twin foundations for operations rooms.",
  },
];

export const services = [
  {
    id: "drone-mapping",
    icon: "drone",
    title: "Drone Mapping & Aerial Surveys",
    text: "High-resolution mapping, 3D models, and inspections",
    sectors: ["infrastructure", "mining", "disaster", "environment"],
    deliverables: [
      "Orthomosaics, DSM/DTM and point clouds you can load into GIS",
      "Plant, tower, dam and corridor inspections with dated photo logs",
      "Repeat flights for change detection on the same alignment",
      "Handover in GeoTIFF, shapefile or file geodatabase",
    ],
  },
  {
    id: "gis-enterprise",
    icon: "enterprise",
    title: "GIS & Enterprise Solutions",
    text: "ArcGIS Enterprise, Web GIS, portal development",
    sectors: ["planning", "smart-cities", "land", "infrastructure"],
    deliverables: [
      "Stand up or tidy an ArcGIS Enterprise / Online organisation",
      "Role-based portal, groups and layer sharing for municipal users",
      "Geodatabase design, data migration and naming standards",
      "Admin SOP so IT can keep it running after handover",
    ],
  },
  {
    id: "utility-network",
    icon: "network",
    title: "Utility Network & Asset Management",
    text: "Design, implement and maintain utility networks",
    sectors: ["water", "infrastructure", "mining"],
    deliverables: [
      "Water, sewer and electricity network models that actually trace",
      "Valves, pipes, pumps and meters linked to the asset register",
      "Mobile inspection forms for field teams",
      "Work-order and maintenance views for operations, not only maps",
    ],
  },
  {
    id: "spatial-analytics",
    icon: "analytics",
    title: "Spatial Data & Analytics",
    text: "Data collection, processing, analysis and dashboards",
    sectors: ["water", "planning", "environment", "disaster"],
    deliverables: [
      "Field capture, cleaning and QA before it hits the live database",
      "Dashboards for leaks, land use, assets and service backlogs",
      "Repeatable ArcGIS / Python jobs instead of one-off spreadsheets",
      "Monthly packs councils and executives can actually use",
    ],
  },
  {
    id: "training",
    icon: "people",
    title: "Training & Certification",
    text: "Esri training, custom courses, facilitator development",
    sectors: ["infrastructure", "water", "planning", "land"],
    deliverables: [
      "ArcGIS Pro Standard and Advanced cohorts with workplace tasks",
      "Exam preparation; Esri’s proctored exam stays with Esri",
      "Facilitator notes, assessments and attendance registers",
      "Certificates of completion; QCTO/NLRD only where the bid requires it",
    ],
  },
  {
    id: "licensing",
    icon: "gear",
    title: "GIS Licensing & Support",
    text: "Esri products, licensing, technical support and system maintenance",
    sectors: ["infrastructure", "water", "smart-cities"],
    deliverables: [
      "Licence list matched to named users, not a generic shopping cart",
      "Supply through authorised Esri channels when the tender requires it",
      "Patching, user onboarding and first-line GIS support",
      "We do not claim resale rights until that authorisation is in the bid pack",
    ],
  },
];

export const projects = [
  {
    title: "Municipal Enterprise GIS",
    place: "Limpopo municipalities",
    text: "Portal, base maps, asset layers and user training packaged for three-year support.",
    image: "/images/geo/ge-urban.jpg",
  },
  {
    title: "Water Network GIS",
    place: "District water services",
    text: "Pipes, valves, reservoirs and field inspection workflows aligned to utility-network practice.",
    image: "/images/geo/ge-water.jpg",
  },
  {
    title: "Environmental Mapping",
    place: "Infrastructure corridors",
    text: "Sensitivity maps, shapefiles and risk layers for biodiversity and flood interfaces.",
    image: "/images/geo/ge-environment.jpg",
  },
];

export const values = [
  { title: "Integrity", text: "Do the right thing", icon: "lock" },
  { title: "Innovation", text: "Use technology for real impact", icon: "bulb" },
  { title: "Excellence", text: "Deliver quality", icon: "gear" },
  { title: "Partnership", text: "Grow together", icon: "people" },
  { title: "Sustainability", text: "Build resilient communities", icon: "leaf" },
];

export const differentiators = [
  {
    title: "End-to-end solutions",
    text: "Drone + GIS + Training + Support",
    image: "/images/geo/ge-diff-drone.jpg",
  },
  {
    title: "Esri certified professionals",
    text: "Esri-skilled team and authorised training pathway",
    image: "/images/geo/ge-diff-gis.jpg",
  },
  {
    title: "Proven experience",
    text: "Infrastructure, water & sanitation, and utilities",
    image: "/images/geo/ge-diff-water.jpg",
  },
  {
    title: "Local expertise",
    text: "Nationwide coverage and African field context",
    image: "/images/geo/ge-diff-local.jpg",
  },
  {
    title: "Compliant and tender-ready",
    text: "Relevant accreditations for public-sector work",
    image: "/images/geo/ge-diff-compliance.jpg",
  },
];

export const stats = [
  { value: "100%", label: "African" },
  { value: "Esri", label: "Aligned in process" },
  { value: "BBBEE", label: "Compliant" },
  { value: "Nationwide", label: "Delivery" },
];

export const trainingTracks = [
  {
    title: "Esri Technical Certification",
    text: "GIS Fundamentals, ArcGIS Pro Foundation, Associate and Professional — exam preparation, not a substitute for Esri’s proctored exam.",
  },
  {
    title: "Custom GIS Training",
    text: "Municipal ArcGIS Pro Standard and Advanced cohorts, assessments and workplace application.",
  },
  {
    title: "Authorised training pathway",
    text: "We work toward Esri-authorised delivery with Esri South Africa. Status for a given bid is stated in the proposal.",
  },
];

export const esriCertPath = [
  { name: "GIS Fundamentals Foundation", level: "Beginner", experience: "Coursework / 3–6 months" },
  { name: "ArcGIS Pro Foundation", level: "Foundation", experience: "0–2 years" },
  { name: "ArcGIS Pro Associate", level: "Professional pathway", experience: "2–4 years" },
  { name: "ArcGIS Pro Professional", level: "Advanced", experience: "4+ years" },
  { name: "ArcGIS Enterprise Administration Professional", level: "Enterprise", experience: "4+ years" },
  { name: "ArcGIS API for Python Associate", level: "GeoAI / automation", experience: "Associate" },
  { name: "ArcGIS Utility Network Associate", level: "Utilities", experience: "Associate" },
];

export const tenderReadiness = [
  {
    title: "South African procurement",
    items: [
      "CIPC company registration with GIS, ICT, training and software activities",
      "National Treasury CSD registration",
      "SARS tax compliance PIN (Good Standing)",
      "B-BBEE affidavit or certificate as applicable",
      "Professional indemnity covering GIS, ICT, training and systems integration",
    ],
  },
  {
    title: "Esri and technical",
    items: [
      "ArcGIS Pro, Enterprise, Online, Python and Utility Network skills matrix",
      "Esri Partner Network / authorised training pursued with Esri South Africa (Midrand)",
      "Licence resale only with the commercial authorisation a tender specifies",
      "QCTO / MICT SETA route where a bid requires accredited learning and NLRD",
      "SAGC GISc practitioners contracted onto the bid team where required",
    ],
  },
  {
    title: "How we bid",
    items: [
      "Lead, specialist or consortium — we do not pretend one firm covers every discipline",
      "Demonstrators: water utility GIS, GeoAI, municipal GIS",
      "Reference letters, CVs, methodology and functionality scoring prepared per RFQ",
      "Training-only RFQs, GIS strategy, web GIS, Enterprise GIS and water GIS are in scope",
    ],
  },
];

export const careers = [
  {
    title: "GIS / ArcGIS lead",
    text: "ArcGIS Pro Associate progressing to Professional. Municipal and infrastructure workflows.",
  },
  {
    title: "Enterprise GIS specialist",
    text: "Portal, Server, geodatabase, HA and security for municipal Enterprise GIS.",
  },
  {
    title: "GeoAI / Python developer",
    text: "ArcGIS API for Python, imagery, automation and spatial analytics.",
  },
  {
    title: "Utility network specialist",
    text: "Water, sewer and electricity network models and tracing.",
  },
  {
    title: "Drone mapping operator",
    text: "Survey-grade capture that lands cleanly in GIS and asset systems.",
  },
  {
    title: "GIS trainer",
    text: "Facilitation, assessment and certification-prep for ArcGIS Pro cohorts.",
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Training", href: "/training" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;
