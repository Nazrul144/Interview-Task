"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  FileText,
  Headphones,
  LifeBuoy,
  Menu,
  MessageCircle,
  Newspaper,
  Rocket,
  Search,
  Sparkles,
  Users,
  Wrench,
  X,
} from "lucide-react";
import Image from "next/image";

type DropdownItem = {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
};

type NavLink = {
  label: string;
  href: string;
  hasDropdown: boolean;
  items?: DropdownItem[];
  featured?: {
    title: string;
    description: string;
    href: string;
    icon: React.ElementType;
  };
};

const NAV_LINKS: NavLink[] = [
  {
    label: "Company",
    href: "/company",
    hasDropdown: true,
    items: [
      {
        title: "About us",
        description: "Learn more about Toxi and our mission.",
        href: "/about",
        icon: BriefcaseBusiness,
      },
      {
        title: "Our customers",
        description: "See how modern teams use Toxi.",
        href: "/customers",
        icon: Users,
      },
      {
        title: "Careers",
        description: "Join the team building the future of work.",
        href: "/careers",
        icon: Rocket,
      },
      {
        title: "Contact",
        description: "Have a question? We'd love to hear from you.",
        href: "/contact",
        icon: MessageCircle,
      },
    ],
    featured: {
      title: "Work better together",
      description:
        "Discover how Toxi helps teams stay focused, organized, and productive.",
      href: "/company",
      icon: Sparkles,
    },
  },

  {
    label: "Features",
    href: "/features",
    hasDropdown: true,
    items: [
      {
        title: "Task management",
        description: "Organize work and keep every task moving.",
        href: "/features/tasks",
        icon: CheckCircle2,
      },
      {
        title: "AI productivity",
        description: "Plan, prioritize, and manage work with AI.",
        href: "/features/ai",
        icon: Sparkles,
      },
      {
        title: "Analytics",
        description: "Understand productivity and team progress.",
        href: "/features/analytics",
        icon: BarChart3,
      },
      {
        title: "Collaboration",
        description: "Bring conversations and work together.",
        href: "/features/collaboration",
        icon: Users,
      },
    ],
    featured: {
      title: "Explore all features",
      description:
        "Everything your team needs to plan, collaborate, and get things done.",
      href: "/features",
      icon: Rocket,
    },
  },

  {
    label: "Pricing",
    href: "/pricing",
    hasDropdown: false,
  },

  {
    label: "Resources",
    href: "/resources",
    hasDropdown: true,
    items: [
      {
        title: "Blog",
        description: "Ideas, insights, and productivity tips.",
        href: "/blog",
        icon: Newspaper,
      },
      {
        title: "Guides",
        description: "Practical guides for working smarter.",
        href: "/guides",
        icon: BookOpen,
      },
      {
        title: "Templates",
        description: "Start faster with ready-made workflows.",
        href: "/templates",
        icon: FileText,
      },
      {
        title: "Help center",
        description: "Find answers and learn how Toxi works.",
        href: "/help",
        icon: CircleHelp,
      },
    ],
    featured: {
      title: "Toxi resources",
      description:
        "Everything you need to get the most out of your workspace.",
      href: "/resources",
      icon: BookOpen,
    },
  },

  {
    label: "Support",
    href: "/supports",
    hasDropdown: true,
    items: [
      {
        title: "Help center",
        description: "Find answers to common questions.",
        href: "/help",
        icon: LifeBuoy,
      },
      {
        title: "Contact support",
        description: "Talk directly with our support team.",
        href: "/contact",
        icon: Headphones,
      },
      {
        title: "Documentation",
        description: "Detailed information about using Toxi.",
        href: "/docs",
        icon: FileText,
      },
      {
        title: "System status",
        description: "Check the current status of Toxi services.",
        href: "/status",
        icon: Wrench,
      },
    ],
    featured: {
      title: "Need a hand?",
      description:
        "Our support team is here whenever you need help with Toxi.",
      href: "/contact",
      icon: Headphones,
    },
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close menus when pressing Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
        setMobileDropdown(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleDropdown = (label: string) => {
    setActiveDropdown((current) =>
      current === label ? null : label
    );
  };

  const toggleMobileDropdown = (label: string) => {
    setMobileDropdown((current) =>
      current === label ? null : label
    );
  };

  const closeAllMenus = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileDropdown(null);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-black/5 bg-white/85 shadow-sm backdrop-blur-xl"
          : "border-b border-transparent bg-white/0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeAllMenus}
          className="group flex items-center gap-2"
        >
          {/* <span className="relative h-6 w-6 overflow-hidden rounded-md bg-[#6C5CE7] shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/20" />
          </span> */}
          <Image src={"/images/logo/logo.png"} width={30} height={30} alt="logo"/>

          <span className="text-2xl font-semibold tracking-tight text-[#0F0F14]">
            toxci
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isOpen = activeDropdown === link.label;

            if (!link.hasDropdown) {
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative flex items-center gap-1.5 text-sm font-medium text-[#0F0F14]/70 transition-colors hover:text-[#0F0F14]"
                >
                  {link.label}

                  <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#6C5CE7] transition-all duration-300 group-hover:w-full" />
                </Link>
              );
            }

            return (
              <div key={link.label} className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown(link.label)}
                  aria-expanded={isOpen}
                  className={`group flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    isOpen
                      ? "text-[#6C5CE7]"
                      : "text-[#0F0F14]/70 hover:text-[#0F0F14]"
                  }`}
                >
                  {link.label}

                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="hidden items-center gap-4 lg:flex">
          {/* Search */}
          <button
            type="button"
            className="group flex items-center gap-2 rounded-full border border-black/10 bg-white/50 px-3 py-1.5 text-xs text-[#0F0F14]/50 transition-all hover:border-[#6C5CE7]/30 hover:bg-white hover:text-[#0F0F14]/70"
          >
            <Search className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />

            <span>Search</span>

            <kbd className="rounded-md border border-black/5 bg-black/[0.03] px-1.5 py-0.5 font-sans text-[10px] text-[#0F0F14]/40">
              ⌘K
            </kbd>
          </button>

          {/* Login */}
          <Link
            href="/login"
            className="text-sm font-medium text-[#0F0F14]/70 transition-colors hover:text-[#0F0F14]"
          >
            Login
          </Link>

          {/* CTA */}
          <Link
            href="/demo"
            className="group flex items-center gap-1.5 rounded-full bg-[#0F0F14] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6C5CE7] hover:shadow-[0_8px_25px_rgba(108,92,231,0.25)]"
          >
            Get a demo

            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen((current) => !current);
            setActiveDropdown(null);
          }}
          className="rounded-lg p-1.5 transition-colors hover:bg-black/5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-[#0F0F14]" />
          ) : (
            <Menu className="h-6 w-6 text-[#0F0F14]" />
          )}
        </button>
      </div>

      {/* ========================================================= */}
      {/* DESKTOP MEGA DROPDOWN */}
      {/* ========================================================= */}

      {activeDropdown && (
        <div className="absolute left-0 right-0 top-full hidden lg:block">
          <div className="mx-auto max-w-7xl px-6">
            {NAV_LINKS.filter(
              (link) => link.label === activeDropdown
            ).map((link) => (
              <div
                key={link.label}
                className="animate-[dropdownIn_180ms_ease-out] overflow-hidden rounded-b-3xl border-x border-b border-black/[0.06] bg-white p-3 shadow-[0_25px_70px_rgba(15,15,20,0.12)]"
              >
                <div className="grid grid-cols-[1fr_260px] gap-3">
                  {/* Links */}
                  <div className="grid grid-cols-2 gap-1">
                    {link.items?.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="group rounded-2xl p-4 transition-all duration-200 hover:bg-[#6C5CE7]/5"
                        >
                          <div className="flex gap-3">
                            {/* Icon */}
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f3ff] text-[#6C5CE7] transition-all duration-200 group-hover:bg-[#6C5CE7] group-hover:text-white group-hover:shadow-[0_6px_18px_rgba(108,92,231,0.2)]">
                              <Icon className="h-4 w-4" />
                            </div>

                            <div className="min-w-0 pt-0.5">
                              <div className="flex items-center gap-1">
                                <span className="text-sm font-semibold text-[#0F0F14]">
                                  {item.title}
                                </span>

                                <ArrowUpRight className="h-3.5 w-3.5 text-[#6C5CE7] opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                              </div>

                              <p className="mt-1 text-xs leading-5 text-[#0F0F14]/45">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  {/* Featured */}
                  {link.featured && (
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6C5CE7] via-[#705fe8] to-[#8172f4] p-5 text-white">
                      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-3xl" />

                      <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-purple-300/20 blur-3xl" />

                      <div className="relative">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/10 backdrop-blur">
                          <link.featured.icon className="h-5 w-5" />
                        </div>

                        <p className="mt-5 text-sm font-semibold">
                          {link.featured.title}
                        </p>

                        <p className="mt-2 text-xs leading-5 text-white/65">
                          {link.featured.description}
                        </p>

                        <Link
                          href={link.featured.href}
                          onClick={() => setActiveDropdown(null)}
                          className="group mt-5 inline-flex items-center gap-1.5 text-xs font-semibold"
                        >
                          Learn more

                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MOBILE MENU */}
      {/* ========================================================= */}

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "max-h-[calc(100vh-72px)] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-black/5 bg-white px-6 py-4">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isOpen = mobileDropdown === link.label;

              if (!link.hasDropdown) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeAllMenus}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-[#0F0F14]/80 transition-colors hover:bg-[#6C5CE7]/5 hover:text-[#6C5CE7]"
                  >
                    {link.label}

                    <ArrowUpRight className="h-4 w-4 text-[#0F0F14]/20" />
                  </Link>
                );
              }

              return (
                <div key={link.label}>
                  <button
                    type="button"
                    onClick={() => toggleMobileDropdown(link.label)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                      isOpen
                        ? "bg-[#6C5CE7]/5 text-[#6C5CE7]"
                        : "text-[#0F0F14]/80 hover:bg-black/[0.03]"
                    }`}
                  >
                    {link.label}

                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-2 space-y-1 border-l border-[#6C5CE7]/15 py-2 pl-3">
                        {link.items?.map((item) => {
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={closeAllMenus}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#6C5CE7]/5"
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f3ff] text-[#6C5CE7]">
                                <Icon className="h-3.5 w-3.5" />
                              </div>

                              <div>
                                <p className="text-xs font-semibold text-[#0F0F14]">
                                  {item.title}
                                </p>

                                <p className="mt-0.5 text-[11px] leading-4 text-[#0F0F14]/40">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile bottom actions */}
          <div className="mt-4 border-t border-black/5 pt-4">
            <button
              type="button"
              className="mb-3 flex w-full items-center gap-3 rounded-xl border border-black/8 bg-[#fafafa] px-4 py-3 text-left text-sm text-[#0F0F14]/50"
            >
              <Search className="h-4 w-4" />

              <span className="flex-1">Search</span>

              <kbd className="rounded-md bg-black/5 px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>
            </button>

            <div className="flex flex-col gap-2">
              <Link
                href="/login"
                onClick={closeAllMenus}
                className="rounded-full py-2.5 text-center text-sm font-medium text-[#0F0F14]/70 transition-colors hover:bg-black/[0.03]"
              >
                Login
              </Link>

              <Link
                href="/demo"
                onClick={closeAllMenus}
                className="flex items-center justify-center gap-2 rounded-full bg-[#0F0F14] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#6C5CE7]"
              >
                Get a demo

                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </nav>
      </div>

      {/* Dropdown animation */}
      <style jsx>{`
        @keyframes dropdownIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}