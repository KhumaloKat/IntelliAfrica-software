export const credentialFilters = [
  { id: "intelliafrica", label: "IntelliAfrica certificate" },
  { id: "vendor", label: "Vendor-exam preparation" },
  { id: "qcto", label: "QCTO occupational award" },
] as const;

export type CredentialFilter = (typeof credentialFilters)[number]["id"];

export type AcademyProgramme = {
  slug: string;
  title: string;
  summary: string;
  domain: "Software engineering" | "Artificial intelligence" | "Cloud and DevOps" | "Software quality";
  level: "Foundation" | "Intermediate" | "Advanced";
  format: "Instructor-led" | "Blended";
  duration: "4 weeks" | "6 weeks" | "8 weeks" | "12 weeks";
  effort: string;
  prerequisite: string;
  outcomes: string[];
  curriculum: { title: string; detail: string }[];
  assessment: { title: string; detail: string }[];
  credentialTags: CredentialFilter[];
  credentials: { name: string; status: string; detail: string }[];
};

const qctoRow = {
  name: "QCTO occupational award",
  status: "Not currently accredited",
  detail:
    "This programme is not a QCTO-accredited occupational qualification. Completion does not lead to a QCTO certificate.",
};

const intelliRow = {
  name: "IntelliAfrica certificate",
  status: "Awarded on completion",
  detail:
    "IntelliAfrica issues a certificate when the stated programme requirements are met. It is a provider certificate, not a QCTO occupational award.",
};

function vendorRow(included: boolean) {
  if (included) {
    return {
      name: "Vendor exam",
      status: "Independent preparation only",
      detail:
        "A cohort may include independent preparation for a cloud practitioner exam. IntelliAfrica does not award that credential, the exam fee is not included, and this is not an authorised vendor course.",
    };
  }
  return {
    name: "Vendor exam",
    status: "Not included",
    detail: "This programme does not prepare learners for a named vendor exam and does not award a vendor credential.",
  };
}

function programme(
  input: Omit<AcademyProgramme, "credentials" | "credentialTags"> & { vendorPrep?: boolean },
): AcademyProgramme {
  const { vendorPrep = false, ...rest } = input;
  return {
    ...rest,
    credentialTags: vendorPrep ? ["intelliafrica", "vendor"] : ["intelliafrica"],
    credentials: [intelliRow, vendorRow(vendorPrep), qctoRow],
  };
}

export const academyProgrammes: AcademyProgramme[] = [
  programme({
    slug: "software-foundations",
    title: "Software foundations",
    summary:
      "A first programme for people who will work with software teams: programming basics, version control, and how a web application is put together.",
    domain: "Software engineering",
    level: "Foundation",
    format: "Instructor-led",
    duration: "6 weeks",
    effort: "About 6 hours a week, including guided practice.",
    prerequisite: "No prior programming role is required. Comfort with a computer and written English is assumed.",
    outcomes: [
      "Write and run small programs that use variables, decisions, loops and functions.",
      "Track changes with Git and explain a commit history to a teammate.",
      "Describe how a browser, an API and a database fit together in a simple web application.",
      "Find and describe a defect from a short test case.",
    ],
    curriculum: [
      { title: "How software is built", detail: "Roles, repositories, and the path from a requirement to a running change." },
      { title: "Programming basics", detail: "Data, control flow, functions and reading error messages." },
      { title: "The web request", detail: "Pages, HTTP, and a first look at an API response." },
      { title: "Working in a team", detail: "Git, reviews, and writing a change so someone else can follow it." },
    ],
    assessment: [
      { title: "Practice exercises", detail: "Short tasks submitted during the programme and kept as evidence of practice." },
      { title: "Module checks", detail: "A short practical check at the end of each module, marked against a published checklist." },
      { title: "Applied task", detail: "A small program and repository that a facilitator reviews against the outcomes." },
    ],
  }),
  programme({
    slug: "full-stack-development",
    title: "Full-stack development",
    summary:
      "Build a small web product from the interface through the API to the database, with tests and a deployment a team can review.",
    domain: "Software engineering",
    level: "Intermediate",
    format: "Blended",
    duration: "12 weeks",
    effort: "About 8 hours a week, mixing live sessions and self-paced build time.",
    prerequisite: "Software foundations, or equivalent experience writing small programs and using Git.",
    outcomes: [
      "Implement a user interface that calls an API and handles loading and error states.",
      "Design a small relational schema and persist data through an application service.",
      "Add automated tests for a critical path and explain what they do not cover.",
      "Deploy a build to a hosted environment and document how to run it.",
    ],
    curriculum: [
      { title: "Product slice", detail: "Turn one user journey into screens, data and acceptance notes." },
      { title: "Interface", detail: "Components, forms, client state and accessible interaction." },
      { title: "API and data", detail: "Request handling, validation, a relational model and queries." },
      { title: "Quality", detail: "Unit and integration tests, plus a review checklist." },
      { title: "Delivery", detail: "Environments, configuration, a deployment and a short runbook." },
      { title: "Handover", detail: "README, known limits and a walkthrough of the finished slice." },
    ],
    assessment: [
      { title: "Weekly build evidence", detail: "Commits and notes that show the slice growing through the programme." },
      { title: "Module checks", detail: "Practical checks for the interface, the API and the tests." },
      { title: "Capstone slice", detail: "A facilitator-reviewed web slice with a repository, tests and a deployment note." },
    ],
  }),
  programme({
    slug: "backend-and-api-development",
    title: "Backend and API development",
    summary:
      "Design and build HTTP APIs that validate input, store data, and fail in ways another team can diagnose.",
    domain: "Software engineering",
    level: "Intermediate",
    format: "Instructor-led",
    duration: "8 weeks",
    effort: "About 7 hours a week.",
    prerequisite: "Programming experience and a basic understanding of HTTP. Software foundations covers that starting point.",
    outcomes: [
      "Specify an API resource with request, response and error shapes.",
      "Implement validation, persistence and a consistent error response.",
      "Protect an endpoint with authentication and explain what is still unprotected.",
      "Write tests for success, validation failure and an unexpected dependency error.",
    ],
    curriculum: [
      { title: "API contracts", detail: "Resources, status codes and examples a client can rely on." },
      { title: "Application services", detail: "Handlers, validation and a clear boundary around the database." },
      { title: "Data access", detail: "Schema, queries, transactions and migration notes." },
      { title: "Access and failure", detail: "Authentication, authorisation, logging and timeouts." },
      { title: "Tests and release", detail: "Automated tests and a checklist for releasing an API change." },
    ],
    assessment: [
      { title: "Contract exercise", detail: "A written API contract reviewed before implementation starts." },
      { title: "Module checks", detail: "Practical checks for validation, data access and authentication." },
      { title: "Service task", detail: "A small API, tests and a short operations note, reviewed by a facilitator." },
    ],
  }),
  programme({
    slug: "ai-and-machine-learning",
    title: "AI and machine learning",
    summary:
      "Frame a prediction problem, prepare data, train a baseline model and report what the result does and does not support.",
    domain: "Artificial intelligence",
    level: "Intermediate",
    format: "Instructor-led",
    duration: "8 weeks",
    effort: "About 7 hours a week.",
    prerequisite: "Comfort with spreadsheets or basic programming. Statistics is taught as it is used, not assumed at degree level.",
    outcomes: [
      "State a decision the model is meant to support, and the data that is allowed to be used.",
      "Prepare a dataset and record the checks that were applied.",
      "Train a baseline model and compare it with a simple non-model rule.",
      "Report accuracy limits, bias risks and what must stay with a person.",
    ],
    curriculum: [
      { title: "Problem framing", detail: "Decisions, labels, leakage and when a model is the wrong tool." },
      { title: "Data", detail: "Quality checks, splits and a record of what changed." },
      { title: "Models", detail: "A baseline classifier or regressor, metrics and error analysis." },
      { title: "Use", detail: "Thresholds, human review and a plain-language findings note." },
    ],
    assessment: [
      { title: "Data record", detail: "A short record of sources, checks and exclusions." },
      { title: "Module checks", detail: "Checks on framing, metrics and the findings note." },
      { title: "Baseline study", detail: "A facilitator-reviewed baseline on a provided dataset, with limits written down." },
    ],
  }),
  programme({
    slug: "generative-ai",
    title: "Generative AI",
    summary:
      "Use generative models in a work setting: prompts, retrieval, review, and the limits of what generated text can be trusted to do.",
    domain: "Artificial intelligence",
    level: "Intermediate",
    format: "Blended",
    duration: "6 weeks",
    effort: "About 6 hours a week.",
    prerequisite: "Experience using workplace software. No model-training background is required.",
    outcomes: [
      "Write a task brief that states the source material, the audience and what the model must not do.",
      "Use retrieval over supplied documents instead of relying on the model’s memory.",
      "Review generated output against the source and record corrections.",
      "Describe privacy, intellectual-property and accuracy risks for a proposed use.",
    ],
    curriculum: [
      { title: "Where generative tools fit", detail: "Drafting, summarising, classification, and tasks that need a person." },
      { title: "Instructions and context", detail: "Prompts, examples and failure modes." },
      { title: "Grounding", detail: "Answering from supplied documents and citing the passage used." },
      { title: "Review and risk", detail: "Human review, personal information and what is not published as fact." },
    ],
    assessment: [
      { title: "Task briefs", detail: "Written briefs for two workplace tasks, including refusals." },
      { title: "Grounded exercise", detail: "An answer produced from supplied documents, with sources marked." },
      { title: "Risk note", detail: "A short note on privacy and accuracy for the chosen use, reviewed by a facilitator." },
    ],
  }),
  programme({
    slug: "agentic-ai",
    title: "Agentic AI",
    summary:
      "Design a supervised agent workflow: tools, steps, stop conditions and a human decision where the workflow must not continue alone.",
    domain: "Artificial intelligence",
    level: "Advanced",
    format: "Instructor-led",
    duration: "6 weeks",
    effort: "About 7 hours a week.",
    prerequisite: "Generative AI, or equivalent experience reviewing model output in a work process.",
    outcomes: [
      "Define a workflow with inputs, tools, allowed actions and a stop condition.",
      "Separate steps the agent may take from steps that require a person.",
      "Evaluate a run with a checklist: task success, tool misuse and unsupported claims.",
      "Document an incident path for a wrong or unsafe action.",
    ],
    curriculum: [
      { title: "Workflow design", detail: "Goals, tools, memory and the boundary of the agent." },
      { title: "Tool use", detail: "Calling a defined tool, handling a failed call and avoiding unbounded loops." },
      { title: "Supervision", detail: "Approval points, logs and what is stored about a run." },
      { title: "Evaluation", detail: "A test set of tasks and a written judgement of the result." },
    ],
    assessment: [
      { title: "Workflow specification", detail: "A specification reviewed before any tool is connected." },
      { title: "Supervised run", detail: "A recorded run on a practice task, with the human approval shown." },
      { title: "Evaluation note", detail: "A facilitator-reviewed note on success, failure and what must stay manual." },
    ],
  }),
  programme({
    vendorPrep: true,
    slug: "cloud-and-devops",
    title: "Cloud and DevOps",
    summary:
      "Place a small application in a cloud environment with repeatable build, configuration, monitoring and a rollback note.",
    domain: "Cloud and DevOps",
    level: "Intermediate",
    format: "Instructor-led",
    duration: "8 weeks",
    effort: "About 7 hours a week.",
    prerequisite: "Experience building or releasing a small application. Full-stack development or backend and API development is suitable preparation.",
    outcomes: [
      "Describe an environment split between development and production and what is allowed to differ.",
      "Automate a build and a deployment for a sample application.",
      "Add a health check and a log or metric that shows the application is running.",
      "Write a rollback step that another person can follow.",
    ],
    curriculum: [
      { title: "Cloud building blocks", detail: "Compute, storage, network access and identity at a practitioner level." },
      { title: "Environments", detail: "Configuration, secrets and the difference between a laptop and a hosted environment." },
      { title: "Delivery pipeline", detail: "Build, test and deploy steps for a sample application." },
      { title: "Run", detail: "Health, logs, a simple alert and a rollback note." },
    ],
    assessment: [
      { title: "Environment map", detail: "A diagram of the sample environments and who can change them." },
      { title: "Pipeline evidence", detail: "A recorded pipeline run for the sample application." },
      { title: "Runbook", detail: "A facilitator-reviewed runbook covering health, failure and rollback." },
    ],
  }),
  programme({
    slug: "software-testing",
    title: "Software testing",
    summary:
      "Plan and run tests for a small application: risk, cases, defects and a report a delivery team can act on.",
    domain: "Software quality",
    level: "Foundation",
    format: "Instructor-led",
    duration: "4 weeks",
    effort: "About 6 hours a week.",
    prerequisite: "No testing job is required. Familiarity with using a web application is enough.",
    outcomes: [
      "Identify risks for a feature and choose what to test first.",
      "Write test cases that another person can run.",
      "Log a defect with steps, expected result and actual result.",
      "Summarise coverage and open risk at the end of a test cycle.",
    ],
    curriculum: [
      { title: "Risk and scope", detail: "What a test cycle is for, and what it will not claim." },
      { title: "Test design", detail: "Cases, data and the difference between a check and an exploration." },
      { title: "Execution", detail: "Running cases, recording evidence and writing a useful defect." },
      { title: "Reporting", detail: "A cycle summary a developer or manager can use." },
    ],
    assessment: [
      { title: "Risk list", detail: "A prioritised list for a supplied feature." },
      { title: "Case pack", detail: "Executable cases and at least one logged defect from a practice build." },
      { title: "Cycle report", detail: "A facilitator-reviewed report of what was tested and what remains unknown." },
    ],
  }),
];

export function getAcademyProgramme(slug: string) {
  return academyProgrammes.find((item) => item.slug === slug) ?? null;
}

export function programmeImage(slug: string) {
  return `/institute/prog-${slug}.jpg`;
}
