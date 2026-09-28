import { resolveCourseSlug } from "./course-slug-aliases";

export type CourseModule = {
  title: string;
  lessons: string[];
};

export type CourseMaterial = {
  title: string;
  href?: string;
};

export type Course = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  overview: string;
  image: string;
  previewVideoUrl?: string | null;
  category: string;
  learningOutcomes: string[];
  industryApplications: string[];
  requirements: string[];
  targetAudience: string[];
  modules: CourseModule[];
  materials: CourseMaterial[];
};

/**
 * Static course catalogue kept as seed/reference data only.
 * Public pages read published courses from PostgreSQL via Prisma.
 */
export { courseSlugAliases, resolveCourseSlug } from "./course-slug-aliases";

export const courses: Course[] = [
  {
    slug: "agricultural-drone-training",
    title: "Agricultural Drone Training",
    category: "Agriculture",
    image: "/course-01.jpg",
    shortDescription:
      "Practical training for agricultural drone operations, field workflows, and farm-focused data capture.",
    description:
      "This course introduces professional agricultural drone operations, from field setup and safe flight practice to capturing useful crop and terrain information.",
    overview:
      "Agricultural drone work combines flight operations with field workflow, mission planning, and data capture that supports crop monitoring and farm decision-making. The course covers how drones are used in agricultural settings, the technologies involved in field assessment, and the practical steps needed to collect usable aerial information. Learners focus on operational procedures, safety-minded field practice, and the application of drone systems to precision agriculture tasks. The training is presented as technical and operational instruction, not as a licensing or certification programme.",
    learningOutcomes: [
      "Describe how drones are used in agricultural operations and crop monitoring.",
      "Plan basic agricultural flight missions for field assessment and data capture.",
      "Apply field workflows for crop observation and agricultural data collection.",
      "Identify operational safety considerations for agricultural drone work.",
      "Recognise how captured aerial information can support farm decision-making.",
    ],
    industryApplications: [
      "Precision agriculture",
      "Crop monitoring",
      "Field scouting",
      "Agricultural mapping",
      "Farm operational assessment",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in drone technology and agricultural applications",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Drone operators",
      "Agricultural professionals",
      "Farm operations personnel",
      "Technicians supporting agricultural technology",
    ],
    modules: [
      {
        title: "Module 1 — Introduction to Agricultural Drone Operations",
        lessons: [
          "Role of drones in agricultural work",
          "Platform types used in farm operations",
          "Field operating context and constraints",
        ],
      },
      {
        title: "Module 2 — Agricultural Mission Planning",
        lessons: [
          "Defining the field objective",
          "Coverage patterns for crop and terrain capture",
          "Pre-flight checks and site assessment",
        ],
      },
      {
        title: "Module 3 — Drone Data Collection",
        lessons: [
          "Capturing agricultural imagery and field data",
          "Sensor considerations for farm operations",
          "Organising collected datasets",
        ],
      },
      {
        title: "Module 4 — Crop Monitoring Applications",
        lessons: [
          "Visual crop observation from aerial capture",
          "Field scouting support",
          "Using captured information in agricultural review",
        ],
      },
      {
        title: "Module 5 — Operational Procedures",
        lessons: [
          "On-site operating practice",
          "Safety-minded field procedures",
          "Post-operation review and data handover",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "multispectral-imaging-precision-agriculture",
    title: "Multispectral Imaging for Precision Agriculture",
    category: "Agriculture",
    image: "/course-03.jpg",
    shortDescription:
      "Use imaging and data interpretation methods to support crop analysis and precision agriculture.",
    description:
      "This course focuses on multispectral and related imaging approaches used in precision agriculture, including how aerial imagery is planned, captured, and interpreted.",
    overview:
      "Multispectral imaging is used in precision agriculture to capture information beyond what is visible to the unaided eye. The course explains how imaging sensors, mission planning, and interpretation methods support crop monitoring and agricultural analysis. Learners look at how aerial imagery is acquired, organised, and reviewed for crop assessment. Practical work centres on imaging workflows and data interpretation rather than equipment sales or proprietary product training. No claim is made that the course confers a remote sensing qualification.",
    learningOutcomes: [
      "Explain the role of multispectral imaging in precision agriculture.",
      "Describe how imaging missions are planned for crop analysis.",
      "Identify practical considerations when capturing agricultural imagery.",
      "Interpret basic aerial imaging outputs used in crop monitoring.",
      "Relate imaging workflows to agricultural decision support.",
    ],
    industryApplications: [
      "Crop health observation",
      "Precision agriculture analysis",
      "Vegetation monitoring",
      "Agricultural research support",
      "Field variability assessment",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in imaging, data, or agricultural technology",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Agricultural professionals",
      "Drone operators working with imaging payloads",
      "Technicians supporting crop monitoring",
      "Practitioners interested in agricultural data",
    ],
    modules: [
      {
        title: "Module 1 — Imaging for Precision Agriculture",
        lessons: [
          "Why imaging is used in crop monitoring",
          "Visible and multispectral capture in agricultural work",
          "Limitations of aerial imagery",
        ],
      },
      {
        title: "Module 2 — Sensors and Capture Methods",
        lessons: [
          "Imaging payloads used on agricultural drones",
          "Mission settings that affect image quality",
          "Field conditions and capture timing",
        ],
      },
      {
        title: "Module 3 — Planning Imaging Missions",
        lessons: [
          "Defining the monitoring objective",
          "Overlap, altitude, and coverage considerations",
          "Preparing a repeatable imaging workflow",
        ],
      },
      {
        title: "Module 4 — Interpreting Agricultural Imagery",
        lessons: [
          "Reviewing captured datasets",
          "Basic vegetation and crop observation methods",
          "Communicating findings to agricultural teams",
        ],
      },
      {
        title: "Module 5 — Operational Imaging Practice",
        lessons: [
          "Field procedures for imaging missions",
          "Data organisation after capture",
          "Practical review of an imaging workflow",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "mapping-and-surveying",
    title: "Mapping & Surveying",
    category: "Surveying & Mapping",
    image: "/course-03.jpg",
    shortDescription:
      "Plan and capture mapping missions for surveying, site documentation, and geospatial outputs.",
    description:
      "Learners work with mapping mission planning, aerial capture patterns, and surveying-oriented drone operations used in land, site, and infrastructure documentation.",
    overview:
      "Drone mapping and surveying uses planned aerial capture to document land, sites, and built environments. The course covers mission planning, capture patterns, and the operational steps that produce geospatial outputs used in survey and documentation work. Learners focus on how mapping missions are structured, what data is collected, and how those outputs support topographic, construction, and land-development review. The course is operational and technical in nature. It does not replace professional surveying registration or statutory survey practice.",
    learningOutcomes: [
      "Describe drone mapping workflows used in surveying and site documentation.",
      "Plan aerial mapping missions with coverage and capture considerations.",
      "Apply flight patterns used for geospatial data collection.",
      "Identify outputs commonly produced from mapping missions.",
      "Recognise operational limits of drone-based mapping in professional work.",
    ],
    industryApplications: [
      "Topographic surveys",
      "Construction documentation",
      "Land development",
      "Infrastructure mapping",
      "Site progress capture",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in mapping, surveying, or geospatial work",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Surveying professionals",
      "Drone operators",
      "Construction and site personnel",
      "Technicians supporting geospatial capture",
    ],
    modules: [
      {
        title: "Module 1 — Introduction to Aerial Mapping",
        lessons: [
          "Drone mapping in surveying practice",
          "Photogrammetry and geospatial capture concepts",
          "When aerial mapping is useful",
        ],
      },
      {
        title: "Module 2 — Mapping Mission Planning",
        lessons: [
          "Setting mapping objectives",
          "Altitude, overlap, and ground coverage",
          "Site constraints and flight planning",
        ],
      },
      {
        title: "Module 3 — Capture Operations",
        lessons: [
          "Executing mapping flight patterns",
          "Image quality and operational checks",
          "Ground control and reference considerations",
        ],
      },
      {
        title: "Module 4 — Geospatial Outputs",
        lessons: [
          "Orthomosaics, models, and related products",
          "Reviewing mapping results",
          "Handover of mapping datasets",
        ],
      },
      {
        title: "Module 5 — Survey-Oriented Operating Practice",
        lessons: [
          "Field procedures for mapping work",
          "Safety and site coordination",
          "Practical mapping workflow review",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "powerline-and-solar-inspection",
    title: "Powerline & Solar Inspection",
    category: "Infrastructure Inspection",
    image: "/course-05.jpg",
    shortDescription:
      "Inspect energy and infrastructure assets using structured drone operations and visual analysis.",
    description:
      "This course covers drone-based inspection methods for powerline and solar infrastructure, with emphasis on structured capture, visual review, and operational practice.",
    overview:
      "Infrastructure inspection uses drones to capture visual and thermal information from powerlines, substations, and solar photovoltaic assets. The course explains structured inspection workflows, the technologies used for visual and thermal review, and why consistent capture methods matter for energy infrastructure. Practical work focuses on planning inspection missions, capturing usable imagery, and reviewing assets in a methodical way. The course does not authorise work on live electrical systems or replace utility-specific competency requirements.",
    learningOutcomes: [
      "Describe drone inspection methods used on powerline and solar assets.",
      "Plan structured capture missions for energy infrastructure.",
      "Identify visual and thermal inspection considerations.",
      "Apply a methodical approach to reviewing inspection imagery.",
      "Recognise operational and safety limits around energy infrastructure.",
    ],
    industryApplications: [
      "Transmission infrastructure",
      "Distribution infrastructure",
      "Solar PV inspection",
      "Thermal inspection",
      "Asset condition review",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in inspection, energy infrastructure, or drone operations",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Engineering personnel",
      "Inspection technicians",
      "Drone operators",
      "Asset management support staff",
    ],
    modules: [
      {
        title: "Module 1 — Inspection of Energy Infrastructure",
        lessons: [
          "Why drones are used for powerline and solar inspection",
          "Visual and thermal inspection concepts",
          "Asset types and inspection context",
        ],
      },
      {
        title: "Module 2 — Powerline Inspection Workflows",
        lessons: [
          "Transmission and distribution inspection tasks",
          "Capture distance, angle, and consistency",
          "Reviewing line and hardware imagery",
        ],
      },
      {
        title: "Module 3 — Solar PV Inspection",
        lessons: [
          "Aerial inspection of solar arrays",
          "Visual and thermal observation of PV assets",
          "Documenting inspection findings",
        ],
      },
      {
        title: "Module 4 — Structured Capture and Review",
        lessons: [
          "Mission planning for inspection work",
          "Organising inspection datasets",
          "Communicating observed conditions",
        ],
      },
      {
        title: "Module 5 — Operational Practice around Infrastructure",
        lessons: [
          "Site procedures and coordination",
          "Safety-minded operating practice",
          "Practical inspection workflow review",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "surveillance-and-monitoring",
    title: "Surveillance & Monitoring",
    category: "Surveillance",
    image: "/course-06.jpg",
    shortDescription:
      "Apply drones and sensing methods to security, observation, and operational monitoring.",
    description:
      "This course introduces surveillance and monitoring applications of drone technology, including observation workflows, sensing considerations, and professional operating practice.",
    overview:
      "Surveillance and monitoring applications use drones and sensing workflows to support observation, security awareness, and operational oversight. The course covers how aerial observation is planned, what sensing methods are commonly involved, and how monitoring tasks are carried out in a structured way. Learners focus on operational practice, situational awareness, and responsible use of observation technology. The course does not provide security licensing, law-enforcement authority, or legal advice on surveillance.",
    learningOutcomes: [
      "Describe drone-based surveillance and monitoring applications.",
      "Plan observation missions for security and operational awareness.",
      "Identify sensing and payload considerations for monitoring work.",
      "Apply structured observation and reporting practice.",
      "Recognise responsible-use considerations in aerial monitoring.",
    ],
    industryApplications: [
      "Site security observation",
      "Perimeter monitoring",
      "Operational oversight",
      "Incident awareness support",
      "Remote site monitoring",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in drone technology, security, or operational monitoring",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Security professionals",
      "Drone operators",
      "Operations and site monitoring personnel",
      "Technicians supporting observation systems",
    ],
    modules: [
      {
        title: "Module 1 — Aerial Observation and Monitoring",
        lessons: [
          "Roles of drones in surveillance and monitoring",
          "Observation versus inspection tasks",
          "Operating context and constraints",
        ],
      },
      {
        title: "Module 2 — Sensing and Payloads",
        lessons: [
          "Cameras and sensing methods used in monitoring",
          "Day, night, and situational capture considerations",
          "Limitations of aerial observation",
        ],
      },
      {
        title: "Module 3 — Mission Planning for Monitoring",
        lessons: [
          "Defining the observation objective",
          "Coverage, dwell, and routing",
          "Coordination with ground operations",
        ],
      },
      {
        title: "Module 4 — Operating Practice",
        lessons: [
          "Conducting monitoring flights",
          "Situational awareness during operations",
          "Recording and handing over observations",
        ],
      },
      {
        title: "Module 5 — Responsible Use",
        lessons: [
          "Professional operating practice",
          "Privacy and responsible observation considerations",
          "Practical monitoring workflow review",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "drone-technical-engineering-and-maintenance",
    title: "Drone Technical Engineering & Maintenance",
    category: "Engineering",
    image: "/course-04.jpg",
    shortDescription:
      "Build practical engineering and maintenance skills for drone systems, components, and diagnostics.",
    description:
      "Learners study drone platforms, flight systems, and maintenance practice, including technical assembly, component familiarity, and keeping professional systems operational.",
    overview:
      "Drone technical engineering and maintenance focuses on the platforms, components, and systems that make professional aircraft operational. The course covers airframes, propulsion, flight controllers, power systems, and diagnostic practice. Learners work with the engineering mindset needed to assemble, inspect, and maintain drone systems. Practical emphasis is on component familiarity, fault-finding approach, and maintenance workflows. The course does not claim manufacturer certification or aircraft airworthiness approval.",
    learningOutcomes: [
      "Identify major drone subsystems and their functions.",
      "Describe assembly and integration practice for common platforms.",
      "Apply a structured approach to inspection and basic diagnostics.",
      "Recognise maintenance considerations for professional drone systems.",
      "Relate engineering knowledge to operational reliability.",
    ],
    industryApplications: [
      "Platform assembly and integration",
      "Workshop maintenance",
      "Component diagnostics",
      "Flight system support",
      "Technical operations support",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in electronics, mechanics, or drone systems",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Technicians",
      "Engineering personnel",
      "Drone operators responsible for equipment care",
      "Learners developing platform engineering skills",
    ],
    modules: [
      {
        title: "Module 1 — Drone Systems Overview",
        lessons: [
          "Airframe, propulsion, and payload architecture",
          "Flight controllers and supporting electronics",
          "Power and communication subsystems",
        ],
      },
      {
        title: "Module 2 — Assembly and Integration",
        lessons: [
          "Mechanical assembly practice",
          "Wiring, connectors, and component placement",
          "Integration checks before operation",
        ],
      },
      {
        title: "Module 3 — Diagnostics and Fault Finding",
        lessons: [
          "Common failure modes",
          "Structured diagnostic approach",
          "Using logs and visual inspection",
        ],
      },
      {
        title: "Module 4 — Maintenance Practice",
        lessons: [
          "Routine inspection and servicing",
          "Battery, motor, and airframe care",
          "Workshop organisation",
        ],
      },
      {
        title: "Module 5 — Keeping Systems Operational",
        lessons: [
          "Pre- and post-operation technical checks",
          "Recording maintenance activity",
          "Practical engineering workflow review",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "computer-vision-based-drone-control",
    title: "Computer Vision-Based Drone Control",
    category: "Computer Vision",
    image: "/course-07.jpg",
    shortDescription:
      "Explore computer vision methods used to detect, track, and support intelligent drone control.",
    description:
      "This course introduces computer vision concepts applied to drone control and perception, including detection, tracking, and vision-assisted operation.",
    overview:
      "Computer vision-based drone control uses cameras and algorithms to detect, track, and support intelligent flight behaviour. The course introduces perception concepts, detection and tracking methods, and how vision outputs can inform drone control. Learners look at the technologies involved in vision-assisted operation and the practical considerations of using computer vision in aerial systems. The course is technical and introductory in nature. It does not claim that learners will deploy autonomous systems in regulated airspace.",
    learningOutcomes: [
      "Explain how computer vision supports drone perception and control.",
      "Describe detection and tracking methods used with aerial imagery.",
      "Identify the relationship between vision outputs and control tasks.",
      "Recognise practical limits of vision-based drone operation.",
      "Relate computer vision concepts to emerging drone applications.",
    ],
    industryApplications: [
      "Object detection from aerial views",
      "Target tracking",
      "Vision-assisted navigation support",
      "Intelligent inspection support",
      "Research and prototype perception systems",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in computer vision, software, or intelligent systems",
      "Familiarity with basic technical or programming concepts may be beneficial",
    ],
    targetAudience: [
      "Developers",
      "Computer vision practitioners",
      "Engineering personnel",
      "Learners exploring intelligent drone systems",
    ],
    modules: [
      {
        title: "Module 1 — Vision and Aerial Perception",
        lessons: [
          "What computer vision contributes to drone systems",
          "Cameras, frames, and visual data",
          "Perception versus direct remote control",
        ],
      },
      {
        title: "Module 2 — Detection Methods",
        lessons: [
          "Object detection concepts",
          "Features, models, and aerial viewpoints",
          "Evaluating detection results",
        ],
      },
      {
        title: "Module 3 — Tracking and Following",
        lessons: [
          "Tracking moving objects in video",
          "Stability and loss-of-track issues",
          "Using tracks to support operator awareness",
        ],
      },
      {
        title: "Module 4 — Vision-Assisted Control",
        lessons: [
          "From perception output to control input",
          "Assisted flight behaviours",
          "Safety and fallback considerations",
        ],
      },
      {
        title: "Module 5 — Applied Vision Workflows",
        lessons: [
          "Setting up a basic vision pipeline",
          "Testing with recorded or live imagery",
          "Practical vision-and-control review",
        ],
      },
    ],
    materials: [],
  },
  {
    slug: "drone-light-show",
    title: "Drone Light Show",
    category: "Drone Light Show",
    image: "/course-02-drone-light-show.png",
    shortDescription:
      "Design and run choreographed drone light shows using Skybrush, from formation planning to live playback.",
    description:
      "This course introduces professional drone light-show workflows with Skybrush, covering show design, formation safety, and live playback practice.",
    overview:
      "Drone light shows use coordinated fleets to create aerial formations, text, and animated scenes. This course follows the Skybrush toolchain in five parts: Skybrush Studio for Blender, the protocol specification, Skybrush Live, Skybrush Server, and show-night operations. Module 1 is the design desk — hardware for a show aircraft, Studio installation, formations and storyboard, then a checked .skyc export. Later modules cover how that file is specified, played, served, and run on site with crew, rehearsal, and abort practice. The course does not authorise public-event flying, replace aviation permissions, or confer manufacturer certification.",
    learningOutcomes: [
      "Describe how drone light shows are planned, designed, and flown as a coordinated fleet.",
      "Use Skybrush concepts to author formations, trajectories, and lighting cues.",
      "Check spacing, timing, and geofence constraints before playback.",
      "Outline a Skybrush Live rehearsal and show-delivery workflow.",
      "Brief a show crew and name hold, abort, and recovery actions before authorize.",
      "Recognise safety, airspace, and site limits for light-show operations.",
    ],
    industryApplications: [
      "Public and private light-show events",
      "Brand and stadium displays",
      "Festival and celebration programming",
      "Show design and pre-visualisation",
      "Live fleet playback and rehearsal",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in drone operations, show design, or Skybrush",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Show designers and operators",
      "Drone operators working with fleets",
      "Event and entertainment technicians",
      "Learners exploring Skybrush-based light shows",
    ],
    modules: [
      {
        title: "Module 1 — Skybrush Studio for Blender",
        lessons: [
          "Course map and the Skybrush suite",
          "Equipment for a light-show drone",
          "Install Studio for Blender",
          "Key concepts: grid, formations, and storyboard",
          "Design workflow, safety checks, and .skyc export",
        ],
      },
      {
        title: "Module 2 — Skybrush Protocol Specification",
        lessons: [
          "Flockwave actors, envelope, and transports",
          "Objects, device trees, and UAV status",
          "SHOW, clocks, and how .skyc is commanded",
          "Authentication and what stays off the radio",
        ],
      },
      {
        title: "Module 3 — Skybrush Live",
        lessons: [
          "Install Live and connect to Server",
          "Show control checklist from .skyc to authorize",
          "Mapping, upload, SHOW mode, and the clock",
          "Suspend, collective RTH, land, and HALT",
        ],
      },
      {
        title: "Module 4 — Skybrush Server",
        lessons: [
          "skybrushd, config files, and localhost:5000",
          "mavlink networks, SYSID, and fleet size",
          "RTK sources, routing, and Sidekick",
          "virtual_uavs and a show-night Server brief",
        ],
      },
      {
        title: "Module 5 — Show operations",
        lessons: [
          "Skybrush Live operator workflow",
          "Rehearsal, hold, abort, and recovery practice",
          "Lighting, telemetry, and show-clock coordination",
          "From design file to on-site execution",
          "Crew briefings and contingency planning",
          "Practical Skybrush show workflow review",
        ],
      },
    ],
    materials: [
      {
        title: "Module 1 slides — Skybrush Studio for Blender",
        href: "/course-slides/drone-light-show/module-01-skybrush-studio.pdf",
      },
      {
        title: "Module 2 slides — Protocol specification",
        href: "/course-slides/drone-light-show/module-02-protocol-specification.pptx",
      },
      {
        title: "Module 3 slides — Skybrush Live",
        href: "/course-slides/drone-light-show/module-03-skybrush-live.pptx",
      },
      {
        title: "Module 4 slides — Skybrush Server",
        href: "/course-slides/drone-light-show/module-04-skybrush-server.pptx",
      },
      {
        title: "Module 5 slides — Show operations",
        href: "/course-slides/drone-light-show/module-05-show-operations.pptx",
      },
      {
        title: "Skybrush Server documentation",
        href: "https://docs.skybrush.io/public/skybrush-server-doc/latest/",
      },
      {
        title: "Skybrush Live documentation",
        href: "https://docs.skybrush.io/public/skybrush-live-doc/latest/",
      },
      {
        title: "Skybrush protocol specification",
        href: "https://docs.skybrush.io/public/skybrush-protocol-spec/latest/",
      },
      {
        title: "Skybrush Studio for Blender",
        href: "https://docs.skybrush.io/public/skybrush-studio-for-blender/latest/",
      },
      { title: "Skybrush", href: "https://skybrush.io/" },
    ],
  },
  {
    slug: "real-estate-infrastructure-inspection",
    title: "Real Estate Infrastructure Inspection",
    category: "Infrastructure Inspection",
    image: "/course-10-real-estate.jpg",
    shortDescription:
      "Inspect property, buildings, and site infrastructure with structured drone capture for real-estate review.",
    description:
      "This course covers drone-based inspection of real-estate assets, including roofs, facades, grounds, and on-site infrastructure used in property assessment.",
    overview:
      "Real-estate infrastructure inspection uses drones to document buildings, roofs, exteriors, access routes, and site services that affect property condition and value. The course is four teaching blocks that match how a job runs: authority and brief, then envelope, then site, then deliver. Occupied-site practice is the last lesson of capture and handover, not a fifth module, so learners meet the 50 m, permission, and privacy rules before they fly the envelope lessons as a pack. The product is a repeatable inspection method, not a named software stack. Practical work is operational and visual. The course does not replace a registered property valuer, structural engineer, or building inspector, does not issue a SACAA Remote Pilot Licence or UASOC, and it does not authorise access to restricted sites.",
    learningOutcomes: [
      "Describe drone inspection tasks used on real-estate and site infrastructure.",
      "Plan structured capture of roofs, facades, grounds, and access infrastructure.",
      "Identify visual condition cues that belong in a property inspection set.",
      "Organise imagery and notes for listing, due diligence, or maintenance handover.",
      "Apply safety-minded operating practice around occupied buildings and public edges.",
    ],
    industryApplications: [
      "Residential and commercial property review",
      "Roof and facade inspection",
      "Estate and development site documentation",
      "Due diligence and condition surveys",
      "Facilities and grounds infrastructure checks",
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in inspection, property, or drone operations",
      "Familiarity with basic technical concepts may be beneficial",
    ],
    targetAudience: [
      "Property and facilities personnel",
      "Inspection technicians",
      "Drone operators serving real-estate clients",
      "Development and asset-management support staff",
    ],
    modules: [
      {
        title: "Module 1 — Why drones, and what you are allowed to do",
        lessons: [
          "Why drones are used for listing, due diligence, and maintenance",
          "Buildings, grounds, and site services as one inspection set",
          "What this work is not: valuer, engineer, or building inspector",
          "South Africa baseline: commercial vs private flying, owner permission, 50 m from buildings, privacy on occupied plots",
        ],
      },
      {
        title: "Module 2 — Roofs, facades, and the building envelope",
        lessons: [
          "Nadir roof grid, then 45° oblique, then close stills",
          "Valleys, flashing, penetrations, HVAC, chimneys, eaves",
          "Four-elevation facade scan at a constant stand-off",
          "Condition language: observed fact vs inferred cause; when to escalate",
        ],
      },
      {
        title: "Module 3 — Plot, access, and infrastructure",
        lessons: [
          "Driveways, gates, fencing, drainage, external services",
          "Outbuildings, plant, tanks, cables",
          "Context: trees, slope, neighbour edge, public road",
          "How the flight plan changes on an estate vs a single erf",
        ],
      },
      {
        title: "Module 4 — Fly, file, and hand over",
        lessons: [
          "Mission plan for the plot: lines, stand-off, weather, abort",
          "Permissions, neighbours, and public-edge flying",
          "Organising imagery and condition notes",
          "Handover: scope, limitations, and a clear client file",
        ],
      },
    ],
    materials: [
      {
        title: "SACAA Unmanned Aircraft Systems",
        href: "https://www.caa.co.za/industry-information/uas/",
      },
      {
        title: "Part 101.05.14 — operations near buildings",
        href: "https://source.acts.co.za/civil-aviation-act-2009/nr425_101_05_14_operations_in_.php",
      },
      {
        title: "UAV rooftop reconstruction flight parameters (arXiv)",
        href: "https://arxiv.org/html/2504.02084v1",
      },
      {
        title: "Module 1 slides — Why drones, and what you are allowed to do",
        href: "/course-slides/real-estate-inspection/module-01-why-drones.pptx",
      },
      {
        title: "Module 2 slides — Roofs, facades, and the building envelope",
        href: "/course-slides/real-estate-inspection/module-02-building-envelope.pptx",
      },
      {
        title: "Module 3 slides — Plot, access, and infrastructure",
        href: "/course-slides/real-estate-inspection/module-03-site-infrastructure.pptx",
      },
      {
        title: "Module 4 slides — Fly, file, and hand over",
        href: "/course-slides/real-estate-inspection/module-04-handover.pptx",
      },
    ],
  },
];

export function getCourseBySlug(slug: string) {
  const resolved = resolveCourseSlug(slug);
  return courses.find((course) => course.slug === resolved);
}

export function getCourseCategories() {
  return Array.from(new Set(courses.map((course) => course.category)));
}
