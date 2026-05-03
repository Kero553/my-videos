export type KnowledgeChunk = {
  id: string;
  title: string;
  content: string;
  tags: string[];
};

export const KNOWLEDGE_CHUNKS: KnowledgeChunk[] = [
  {
    id: "overview",
    title: "Overview",
    tags: ["overview", "initiative", "goal"],
    content:
      "The Build With AI campaign is a strategic initiative for senior-year students and researchers. It integrates Google Cloud Platform and advanced AI models into academic workflow to increase technical complexity and market readiness of graduation projects.",
  },
  {
    id: "objectives",
    title: "Objectives",
    tags: ["objectives", "credits", "certificates", "badges"],
    content:
      "Objectives include access to Google Cloud credits, Gemini API, and Firebase; technical excellence through GPUs/TPUs; industry alignment between theory and cloud architecture; removing hardware/financial barriers; certified training outcomes; and professional credentialing via Google Cloud Skills Boost badges.",
  },
  {
    id: "ai-services",
    title: "AI Field Services",
    tags: ["ai", "vertex ai", "gemini api"],
    content:
      "For Artificial Intelligence, the campaign provides Vertex AI and Gemini API. Impact: training deep learning models and integrating state-of-the-art LLMs into local applications.",
  },
  {
    id: "data-science-services",
    title: "Data Science Services",
    tags: ["data science", "bigquery", "looker"],
    content:
      "For Data Science, the campaign provides BigQuery and Looker. Impact: analyzing massive datasets and creating professional-grade visualizations for thesis work.",
  },
  {
    id: "cybersecurity-services",
    title: "Cybersecurity Services",
    tags: ["cybersecurity", "cloud iam", "chronicle"],
    content:
      "For Cybersecurity, the campaign provides Cloud IAM and Chronicle. Impact: simulating cloud security protocols, identity management, and threat detection.",
  },
  {
    id: "software-engineering-services",
    title: "Software Engineering Services",
    tags: ["software engineering", "firebase", "app engine"],
    content:
      "For Software Engineering, the campaign provides Firebase and App Engine. Impact: rapid deployment of scalable web/mobile apps with real-time database capabilities.",
  },
  {
    id: "distribution",
    title: "Distribution & Leadership",
    tags: ["gdg", "leadership", "allocation", "support"],
    content:
      "Services are managed through GDG OnCampus leadership with centralized access for credits/API keys/platform access, project vetting by technical requirement, and integration support through specialized workshops and office hours.",
  },
  {
    id: "benefits",
    title: "Strategic Faculty Benefits",
    tags: ["benefits", "employability", "faculty"],
    content:
      "The campaign positions the faculty as a technology innovation leader, improves graduation-project portfolio quality, and increases student employability through exposure to real cloud environments used by major technology firms.",
  },
  {
    id: "requirements",
    title: "Requirements",
    tags: ["requirements", "lab", "internet", "schedule"],
    content:
      "Requirements: lab schedule 2 days/week for next 3 weeks, lab duration 2-3 hours maximum, stable internet, university social-media post, and a focus on upgrading skills.",
  },
];
