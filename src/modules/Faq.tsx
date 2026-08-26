import { ChevronDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

type FAQItem = {
    question: string;
    answer: string;
};

const FAQS: FAQItem[] = [
    {
        question: "What automation features reduce manual work?",
        answer:
            "Toxci auto-assigns tasks based on workload, flags stalled items, and syncs updates across every view in real time — so status meetings become optional, not mandatory.",
    },
    {
        question: "Is there a mobile app for managing tasks on the go?",
        answer:
            "Yes, native iOS and Android apps mirror the full desktop experience, including offline task creation that syncs once you're back online.",
    },
    {
        question: "Can AI help prioritize tasks or analyze workload?",
        answer:
            "The AI assistant ranks your backlog by deadline pressure and team capacity, and flags when someone's overloaded before it becomes a bottleneck.",
    },
    {
        question: "Do you provide real-time reporting and performance insights?",
        answer:
            "Every workspace includes live dashboards for velocity, time-to-completion, and team throughput — exportable as CSV or shared as a live link.",
    },
    {
        question: "How does your platform help teams collaborate better?",
        answer:
            "Shared workspaces, inline comments, and file attachments live directly on each task, so context never gets lost across five different tools.",
    },
];

export default function Faq() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
                {/* Left: heading + contact card */}
                <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-[#0F0F14]/40">
                        Our FAQ
                    </p>
                    <div className="max-w-xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#6C5CE7]/20 bg-[#6C5CE7]/5 px-3 py-1 text-xs font-medium text-[#6C5CE7]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#6C5CE7]" />
                            Got a question?
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-[#0F0F14] sm:text-4xl">
                            What are clients
                            <span className="relative ml-2 inline-block text-[#6C5CE7]">
                                asking?
                                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-[#6C5CE7]/20" />
                            </span>
                        </h2>

                        <p className="mt-4 max-w-md text-sm leading-6 text-[#0F0F14]/50">
                            Have questions about Toxi? Find quick answers about features,
                            integrations, pricing, and how we can help your team work smarter.
                        </p>

                        <Link
                            href="/contact"
                            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#6C5CE7] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_25px_rgba(108,92,231,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5d4ed0] hover:shadow-[0_12px_30px_rgba(108,92,231,0.3)]"
                        >
                            Contact us

                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Right: accordion */}
                <div className="divide-y divide-black/5">
                    {FAQS.map((item) => (
                        <details key={item.question} className="group py-5">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                <span className="text-sm font-medium text-[#0F0F14]">
                                    {item.question}
                                </span>
                                <ChevronDown className="h-4 w-4 shrink-0 text-[#0F0F14]/40 transition-transform group-open:rotate-180" />
                            </summary>
                            <p className="mt-3 text-sm leading-relaxed text-[#0F0F14]/50">
                                {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}