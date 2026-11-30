import type { ReactNode } from "react";

type Scene =
  | "programme"
  | "advise"
  | "team"
  | "software-foundations"
  | "full-stack-development"
  | "backend-and-api-development"
  | "ai-and-machine-learning"
  | "generative-ai"
  | "agentic-ai"
  | "cloud-and-devops"
  | "software-testing";

const labels: Record<Scene, string> = {
  programme: "A catalogue of software and AI programmes",
  advise: "A technology decision before a build or a cohort",
  team: "A cohort planned for a named group",
  "software-foundations": "A first coding exercise with version control",
  "full-stack-development": "An interface, an API, and a database",
  "backend-and-api-development": "An HTTP request and a checked response",
  "ai-and-machine-learning": "A baseline model and what the result supports",
  "generative-ai": "A prompt, a draft, and a review before it is used",
  "agentic-ai": "An agent workflow that stops for a person",
  "cloud-and-devops": "A release with monitoring and a rollback",
  "software-testing": "A test cycle and a report a team can read",
};

function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={title}>
      <rect width="640" height="400" fill="#071525" />
      <rect x="0" y="0" width="640" height="36" fill="#0c2340" />
      <circle cx="20" cy="18" r="5" fill="#e3a23a" />
      <circle cx="38" cy="18" r="5" fill="#0d8f84" />
      <circle cx="56" cy="18" r="5" fill="#e7f6f1" />
      <text x="320" y="23" textAnchor="middle" fill="#d7e4ea" fontSize="12" fontFamily="sans-serif">
        {title}
      </text>
      {children}
    </svg>
  );
}

const photos: Partial<Record<Scene, string>> = {
  programme: "/institute/offer-programme.jpg",
  advise: "/institute/offer-advise.jpg",
  team: "/institute/offer-team.jpg",
  "software-foundations": "/institute/prog-software-foundations.jpg",
  "full-stack-development": "/institute/prog-full-stack-development.jpg",
  "backend-and-api-development": "/institute/prog-backend-and-api-development.jpg",
  "ai-and-machine-learning": "/institute/prog-ai-and-machine-learning.jpg",
  "generative-ai": "/institute/prog-generative-ai.jpg",
  "agentic-ai": "/institute/prog-agentic-ai.jpg",
  "cloud-and-devops": "/institute/prog-cloud-and-devops.jpg",
  "software-testing": "/institute/prog-software-testing.jpg",
};

export function OfferArt({ scene }: { scene: string }) {
  const kind = (scene in labels ? scene : "programme") as Scene;
  const photo = photos[kind];
  if (photo) {
    return <img src={photo} alt="" />;
  }
  if (kind === "software-foundations") {
    return (
      <Screen title={labels[kind]}>
        <text x="48" y="86" fill="#e3a23a" fontSize="16" fontFamily="monospace">git commit -m "first slice"</text>
        <text x="48" y="124" fill="#9fe7dc" fontSize="16" fontFamily="monospace">function greet(name) {"{"}</text>
        <text x="48" y="156" fill="#fff" fontSize="16" fontFamily="monospace">{"  return name"}</text>
        <text x="48" y="188" fill="#9fe7dc" fontSize="16" fontFamily="monospace">{"}"}</text>
        <rect x="48" y="230" width="250" height="110" rx="10" fill="#12324a" />
        <text x="70" y="270" fill="#e7f6f1" fontSize="15" fontFamily="sans-serif">main</text>
        <text x="70" y="300" fill="#9fe7dc" fontSize="14" fontFamily="sans-serif">1 file changed</text>
        <rect x="330" y="230" width="260" height="110" rx="10" fill="#0a746b" />
        <text x="352" y="278" fill="#fff" fontSize="16" fontFamily="sans-serif">A page a team can open</text>
        <text x="352" y="308" fill="#e7f6f1" fontSize="14" fontFamily="sans-serif">HTML, logic, and Git</text>
      </Screen>
    );
  }
  if (kind === "full-stack-development") {
    return (
      <Screen title={labels[kind]}>
        <rect x="28" y="60" width="190" height="290" rx="12" fill="#e7f6f1" />
        <rect x="46" y="82" width="154" height="28" rx="6" fill="#0c2340" />
        <rect x="46" y="126" width="154" height="70" rx="6" fill="#0d8f84" />
        <rect x="46" y="210" width="70" height="36" rx="6" fill="#e3a23a" />
        <text x="123" y="100" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="sans-serif">Interface</text>
        <rect x="236" y="120" width="168" height="170" rx="12" fill="#12324a" />
        <text x="320" y="168" textAnchor="middle" fill="#9fe7dc" fontSize="14" fontFamily="monospace">GET /orders</text>
        <text x="320" y="200" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="monospace">POST /orders</text>
        <text x="320" y="232" textAnchor="middle" fill="#e3a23a" fontSize="14" fontFamily="sans-serif">API</text>
        <rect x="422" y="150" width="188" height="140" rx="12" fill="#0a746b" />
        <text x="516" y="214" textAnchor="middle" fill="#fff" fontSize="16" fontFamily="sans-serif">Database</text>
        <text x="516" y="242" textAnchor="middle" fill="#e7f6f1" fontSize="13" fontFamily="sans-serif">orders, people</text>
      </Screen>
    );
  }
  if (kind === "backend-and-api-development") {
    return (
      <Screen title={labels[kind]}>
        <rect x="36" y="64" width="270" height="280" rx="12" fill="#12324a" />
        <text x="56" y="104" fill="#e3a23a" fontSize="14" fontFamily="monospace">POST /api/learners</text>
        <text x="56" y="146" fill="#9fe7dc" fontSize="14" fontFamily="monospace">name: "Amina"</text>
        <text x="56" y="176" fill="#9fe7dc" fontSize="14" fontFamily="monospace">cohort: "FS-04"</text>
        <text x="56" y="220" fill="#fff" fontSize="14" fontFamily="sans-serif">Checked before save</text>
        <rect x="330" y="64" width="274" height="280" rx="12" fill="#e7f6f1" />
        <text x="354" y="112" fill="#0a746b" fontSize="18" fontFamily="sans-serif">201 Created</text>
        <text x="354" y="156" fill="#0c2340" fontSize="15" fontFamily="monospace">id: "lrn_18"</text>
        <text x="354" y="190" fill="#526172" fontSize="15" fontFamily="sans-serif">A missing name returns</text>
        <text x="354" y="216" fill="#0c2340" fontSize="15" fontFamily="sans-serif">400, with a reason.</text>
      </Screen>
    );
  }
  if (kind === "ai-and-machine-learning") {
    return (
      <Screen title={labels[kind]}>
        <polyline points="70,300 150,250 230,260 310,180 390,150 470,120" fill="none" stroke="#0d8f84" strokeWidth="6" />
        {[70, 150, 230, 310, 390, 470].map((x, i) => (
          <circle key={x} cx={x} cy={[300, 250, 260, 180, 150, 120][i]} r="6" fill="#e3a23a" />
        ))}
        <text x="70" y="340" fill="#9fe7dc" fontSize="13" fontFamily="sans-serif">Training examples</text>
        <rect x="500" y="80" width="110" height="250" rx="12" fill="#12324a" />
        <text x="555" y="130" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="sans-serif">Result</text>
        <text x="555" y="180" textAnchor="middle" fill="#9fe7dc" fontSize="22" fontFamily="sans-serif">0.81</text>
        <text x="555" y="230" textAnchor="middle" fill="#e7f6f1" fontSize="12" fontFamily="sans-serif">What it</text>
        <text x="555" y="250" textAnchor="middle" fill="#e7f6f1" fontSize="12" fontFamily="sans-serif">does not</text>
        <text x="555" y="270" textAnchor="middle" fill="#e7f6f1" fontSize="12" fontFamily="sans-serif">support</text>
      </Screen>
    );
  }
  if (kind === "generative-ai") {
    return (
      <Screen title={labels[kind]}>
        <rect x="36" y="64" width="568" height="70" rx="12" fill="#12324a" />
        <text x="56" y="106" fill="#e7f6f1" fontSize="16" fontFamily="sans-serif">Prompt: summarise the cohort note</text>
        <rect x="36" y="154" width="360" height="190" rx="12" fill="#e7f6f1" />
        <text x="56" y="196" fill="#0c2340" fontSize="16" fontFamily="sans-serif">Draft answer</text>
        <text x="56" y="230" fill="#526172" fontSize="14" fontFamily="sans-serif">Generated text, not a source.</text>
        <text x="56" y="258" fill="#526172" fontSize="14" fontFamily="sans-serif">A person checks it first.</text>
        <rect x="414" y="154" width="190" height="190" rx="12" fill="#e3a23a" />
        <text x="509" y="230" textAnchor="middle" fill="#0c2340" fontSize="16" fontFamily="sans-serif">Review</text>
        <text x="509" y="258" textAnchor="middle" fill="#0c2340" fontSize="14" fontFamily="sans-serif">before use</text>
      </Screen>
    );
  }
  if (kind === "agentic-ai") {
    return (
      <Screen title={labels[kind]}>
        {["Read the task", "Call a tool", "Stop for a person", "Continue or end"].map((step, index) => (
          <g key={step}>
            <rect x="70" y={64 + index * 74} width="420" height="56" rx="12" fill={index === 2 ? "#e3a23a" : "#12324a"} />
            <text x="96" y={98 + index * 74} fill={index === 2 ? "#0c2340" : "#fff"} fontSize="18" fontFamily="sans-serif">{step}</text>
          </g>
        ))}
        <text x="510" y="250" fill="#9fe7dc" fontSize="13" fontFamily="sans-serif">Human</text>
        <text x="510" y="270" fill="#9fe7dc" fontSize="13" fontFamily="sans-serif">decision</text>
      </Screen>
    );
  }
  if (kind === "cloud-and-devops") {
    return (
      <Screen title={labels[kind]}>
        {["Build", "Release", "Monitor", "Rollback"].map((step, index) => (
          <g key={step}>
            <rect x={36 + index * 150} y="90" width="132" height="80" rx="12" fill={index === 3 ? "#e3a23a" : "#0a746b"} />
            <text x={102 + index * 150} y="136" textAnchor="middle" fill={index === 3 ? "#0c2340" : "#fff"} fontSize="16" fontFamily="sans-serif">{step}</text>
          </g>
        ))}
        <rect x="36" y="210" width="568" height="130" rx="12" fill="#12324a" />
        <text x="60" y="258" fill="#9fe7dc" fontSize="16" fontFamily="sans-serif">app.intelliafrica.example</text>
        <text x="60" y="294" fill="#e7f6f1" fontSize="15" fontFamily="sans-serif">Healthy · last release can be rolled back</text>
      </Screen>
    );
  }
  if (kind === "software-testing") {
    return (
      <Screen title={labels[kind]}>
        {[
          ["Login with a valid cohort", "Pass"],
          ["Empty name is rejected", "Pass"],
          ["Report downloads", "Fail"],
        ].map(([name, state], index) => (
          <g key={name}>
            <rect x="36" y={64 + index * 64} width="390" height="52" rx="10" fill="#12324a" />
            <text x="54" y={96 + index * 64} fill="#e7f6f1" fontSize="15" fontFamily="sans-serif">{name}</text>
            <text x="470" y={96 + index * 64} fill={state === "Pass" ? "#9fe7dc" : "#e3a23a"} fontSize="16" fontFamily="sans-serif">{state}</text>
          </g>
        ))}
        <rect x="36" y="268" width="568" height="90" rx="12" fill="#e7f6f1" />
        <text x="56" y="308" fill="#0c2340" fontSize="16" fontFamily="sans-serif">Report: one defect, two cases clear</text>
        <text x="56" y="334" fill="#526172" fontSize="14" fontFamily="sans-serif">Written so a delivery team can act on it.</text>
      </Screen>
    );
  }
  return null;
}
