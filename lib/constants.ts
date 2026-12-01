export const SITE_CONFIG = {
  name: "Muhammad Saad Shabir",
  alternateName: "Saad Shabir",
  url: "https://saadshabir.vercel.app",
  language: "en-CA",
  email: "saad.shabir@hotmail.com",
  github: "https://github.com/saadshabir",
  linkedin: "https://www.linkedin.com/in/saadshabir/",
  resume: "/MuhammadSaad-Shabir_Resume.pdf",
  location: "Ottawa, Canada",
  focus: "Systems & infrastructure",
  description:
    "Muhammad Saad Shabir builds tools for Kubernetes network security, routing simulation, and packet analysis in Ottawa, Canada.",
  school: "Carleton University",
  schoolUrl: "https://carleton.ca/",
} as const;

type ProjectCategory = "active" | "past" | "earlier-experiments";

type Project = {
  id: string;
  name: string;
  url: string;
  description: string;
  tags: readonly string[];
  category: ProjectCategory;
};

export const PROJECT_CATEGORIES: readonly {
  id: ProjectCategory;
  title: string;
}[] = [
  { id: "active", title: "Active Projects" },
  { id: "past", title: "Past Projects" },
  { id: "earlier-experiments", title: "Earlier Experiments" },
];

type WritingEntry = {
  slug: string;
  title: string;
  tabTitle: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  projectId?: string;
};

export type Experience = {
  id: string;
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  description: readonly string[];
};

// Projects data
export const PROJECTS = [
  {
    id: "001",
    name: "ZTAP",
    category: "active",
    url: "https://github.com/saadshabir/ZTAP",
    description:
      "Experimental Linux node agent that uses per-container eBPF to enforce Kubernetes NetworkPolicy rules for IPv4 TCP and UDP traffic. Exports allow and deny decisions through OpenTelemetry.",
    tags: ["eBPF", "Kubernetes", "Network policy"],
  },
  {
    id: "002",
    name: "NetScope",
    category: "active",
    url: "https://github.com/saadshabir/NetScope",
    description:
      "Rust CLI for offline PCAP analysis and live packet capture, with TCP/UDP flow tracking, SYN-flood and port-scan heuristics, a local dashboard, and Prometheus metrics.",
    tags: ["Rust", "Packet analysis", "Flow analysis"],
  },
  {
    id: "007",
    name: "RouteProof",
    category: "active",
    url: "https://github.com/saadshabir/RouteProof",
    description:
      "C++20 routing simulator for OSPF-style networks with ECMP, deterministic link/router failure replay, and reachability analysis. Validated against FRRouting with reproducible benchmarks.",
    tags: ["C++20", "OSPF", "Network verification"],
  },
  {
    id: "003",
    name: "pci-segment",
    category: "past",
    url: "https://github.com/saadshabir/pci-segment",
    description:
      "Go CLI for PCI-DSS network segmentation with YAML policies, Linux eBPF enforcement, AWS/Azure security group syncing, and HTML/JSON audit reports.",
    tags: ["PCI DSS", "Network segmentation", "eBPF"],
  },
  {
    id: "004",
    name: "cloud-netmapper",
    category: "past",
    url: "https://github.com/saadshabir/cloud-netmapper",
    description:
      "Go CLI that maps AWS networks, generates topology diagrams, flags security risks, and tracks infrastructure drift.",
    tags: ["AWS", "Network topology", "Drift detection"],
  },
  {
    id: "005",
    name: "net-guardian",
    category: "earlier-experiments",
    url: "https://github.com/saadshabir/net-guardian",
    description:
      "Python network auditor with ARP device discovery, Nmap port and service scanning, risk checks, anomaly detection, scan history, and JSON/CSV/HTML reports.",
    tags: ["Python", "Nmap", "Anomaly detection"],
  },
  {
    id: "008",
    name: "CloudChat",
    category: "earlier-experiments",
    url: "https://github.com/saadshabir/CloudChat",
    description:
      "Microblogging platform built with Next.js, TypeScript, and PostgreSQL, with Clerk authentication, live feed updates, likes, replies, and reposts.",
    tags: ["Next.js", "PostgreSQL", "Microblogging"],
  },
  {
    id: "006",
    name: "personal-ai-cli",
    category: "earlier-experiments",
    url: "https://github.com/saadshabir/personal-ai-cli",
    description:
      "Self-hosted AI chatbot for the terminal that answers questions about your documents using Ollama, LangChain, and ChromaDB, with source citations.",
    tags: ["Local LLM", "RAG", "Ollama"],
  },
] as const satisfies readonly Project[];

export type ProjectName = (typeof PROJECTS)[number]["name"];

const articles: readonly WritingEntry[] = [
  {
    slug: "ztap-native-policy-persistent-enforcement",
    title: "ZTAP: Native Policy, Persistent Enforcement",
    tabTitle: "ZTAP Policy",
    description:
      "How ZTAP enforces native Kubernetes NetworkPolicy with eBPF, preserves policy through agent restarts, and reduces reconciliation overhead and build size.",
    publishedAt: "2026-10-26",
    updatedAt: "2026-10-28",
    projectId: "001",
  },
  {
    slug: "add-commutative",
    title: "Using a Computer to Prove a + b = b + a",
    tabTitle: "Lean 4 Proof",
    description:
      "A step-by-step proof that natural-number addition is commutative, using Peano axioms, induction, and the Lean 4 proof assistant.",
    publishedAt: "2026-07-18",
  },
  {
    slug: "building-zero-trust-with-ebpf",
    title: "Building Zero Trust with eBPF",
    tabTitle: "eBPF Zero Trust",
    description:
      "A practical look at moving from iptables to eBPF for identity-based network policy, safe policy updates, and observable zero-trust enforcement.",
    publishedAt: "2026-03-28",
    projectId: "001",
  },
];

export const WRITING = articles.map((article) => ({
  ...article,
  url: `/writing/${article.slug}`,
}));

// Experience data
export const EXPERIENCE: readonly Experience[] = [
  {
    id: "ariestech",
    position: "Network Technician",
    company: "AriesTECH",
    startDate: "2024-01",
    endDate: "2025-04",
    description: [
      "Configured and supported Cisco network infrastructure, maintained 99.9% uptime, and used Python to cut setup time by 30%.",
    ],
  },
] as const;
