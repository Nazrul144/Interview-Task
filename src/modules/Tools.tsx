import {
  Cloud,
  ShoppingBag,
  BarChart3,
  MessageCircle,
  Workflow,
  Zap,
} from "lucide-react";

type Integration = {
  name: string;
  description: string;
  icon: typeof Cloud;
  accent: string;
};

const INTEGRATIONS: Integration[] = [
  {
    name: "Dropbox",
    description: "Attach files straight from your Dropbox without leaving a task.",
    icon: Cloud,
    accent: "#0061FF",
  },
  {
    name: "Shopify",
    description: "Turn order issues and returns into tracked tasks automatically.",
    icon: ShoppingBag,
    accent: "#95BF47",
  },
  {
    name: "Hubspot",
    description: "Sync deals and contacts so sales handoffs never get lost.",
    icon: BarChart3,
    accent: "#FF7A59",
  },
  {
    name: "Intercom",
    description: "Escalate a customer conversation into a task in one click.",
    icon: MessageCircle,
    accent: "#6C5CE7",
  },
  {
    name: "Flowmap",
    description: "Visualize how tasks move across teams before they stall.",
    icon: Workflow,
    accent: "#00B894",
  },
  {
    name: "Zapier",
    description: "Connect to 5,000+ apps with zero-code automation triggers.",
    icon: Zap,
    accent: "#FF4A00",
  },
];

export default function Tools() {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] px-6 py-24">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#6C5CE7]/15 blur-[100px]" />

      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Toxci works with the tools you use.
        </h2>
        <p className="mt-3 text-sm text-white/40">
          Connect your workflows or integrate a custom tool with our REST API.
        </p>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INTEGRATIONS.map((tool) => {
          const Icon = tool.icon;
          return (
            <div
              key={tool.name}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:-translate-y-1 hover:border-white/20"
            >
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-20"
                style={{ backgroundColor: tool.accent }}
              />
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${tool.accent}1A` }}
              >
                <Icon className="h-5 w-5" style={{ color: tool.accent }} />
              </span>
              <p className="mt-4 text-sm font-medium text-white">{tool.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/40">
                {tool.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}