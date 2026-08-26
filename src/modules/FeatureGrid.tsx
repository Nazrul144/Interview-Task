import { Layers, Activity, Users2, TrendingUp, Bell } from "lucide-react";

export default function FeatureGrid() {
  return (
    <section className="relative overflow-hidden bg-[#0B0B0F] px-6 py-24">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#6C5CE7]/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-white/40">
          Features built for real work
        </p>
        <h2 className="mx-auto mt-3 max-w-lg text-3xl font-bold tracking-tight text-white">
          Experience features that take your productivity to the next level.
        </h2>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-6xl gap-4 lg:grid-cols-3 lg:grid-rows-2">
        {/* Anchor card: Track your success */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-2 lg:row-span-2">
          <div className="flex items-center gap-2 text-white/70">
            <TrendingUp className="h-4 w-4 text-[#6C5CE7]" />
            <span className="text-sm font-medium">Track your success</span>
          </div>
          <p className="mt-2 max-w-sm text-sm text-white/40">
            Maintaining a good work-life balance and a positive attitude is
            important for mental well-being.
          </p>

          <div className="mt-8 flex items-end gap-3">
            {[35, 60, 45, 80, 55, 90, 70].map((h, i) => (
              <div key={i} className="flex-1">
                <div
                  className="rounded-t-md bg-gradient-to-t from-[#6C5CE7]/20 to-[#6C5CE7]"
                  style={{ height: `${h}px` }}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-8 border-t border-white/10 pt-4 text-left">
            <div>
              <p className="text-lg font-semibold text-white">99%</p>
              <p className="text-xs text-white/40">On time</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-white">18 hrs</p>
              <p className="text-xs text-white/40">Time saved</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-white">100%</p>
              <p className="text-xs text-white/40">Priority met</p>
            </div>
          </div>
        </div>

        {/* Custom workspace */}
        <FeatureCard
          icon={Layers}
          title="Custom workspace"
          description="A workspace in your dashboard is a dedicated environment that brings your tools together."
        />

        {/* Progress tracking */}
        <FeatureCard
          icon={Activity}
          title="Progress tracking"
          description="Time-boxed sprints with live task and project completion percentages."
        />

        {/* Collaborate */}
        <FeatureCard
          icon={Users2}
          title="Collaborate with your team"
          description="Invite teammates or partners to share projects and stay organized together."
        />

        {/* Action needed */}
        <FeatureCard
          icon={Bell}
          title="Your action needed"
          description="We've reviewed your application — a few things need your approval before it ships."
        />
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Layers;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:bg-white/[0.05]">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6C5CE7]/10">
        <Icon className="h-4 w-4 text-[#6C5CE7]" />
      </span>
      <p className="mt-4 text-sm font-medium text-white">{title}</p>
      <p className="mt-2 text-xs leading-relaxed text-white/40">{description}</p>
    </div>
  );
}