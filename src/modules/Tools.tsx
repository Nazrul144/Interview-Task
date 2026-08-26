const rowOne = [
  { name: "Dropbox" },
  { name: "Shopify" },
  { name: "Hubspot" },
  { name: "Slack" },
];

const rowTwo = [
  { name: "Notion" },
  { name: "Intercom" },
  { name: "Flowmap" },
  { name: "Zapier" },
];

const description = "Say goodbye to hidden bank charges.";

const IntegrationCard = ({ name }) => (
  <div className="shrink-0 w-[380px] sm:w-[420px] flex items-center gap-4 bg-white/5 border border-white/10 rounded-full pl-4 pr-8 py-4 backdrop-blur-sm">
    {/* icon placeholder — drop your own brand image/logo here */}
    <div className="w-16 h-16 rounded-full bg-white/10 border border-white/10 shrink-0" />
    <div>
      <p className="text-white font-semibold text-lg">{name}</p>
      <p className="text-gray-400 text-sm mt-0.5">{description}</p>
    </div>
  </div>
);

const IntegrationsSection = () => {
  return (
    <section className="relative bg-[#0b0713] overflow-hidden py-20">
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[500px] bg-indigo-600/30 blur-[140px] rounded-full" />

      {/* heading */}
      <div className="relative text-center max-w-2xl mx-auto px-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Toxci works with the tools you use.
        </h1>
        <p className="text-gray-400 mt-4 leading-relaxed">
          Connect your workflows with integrations that actually work. Use our
          off-the-shelf integrations, or build a custom integration with our
          REST API.
        </p>
      </div>

      {/* rows */}
      <div className="relative mt-16 space-y-6">
        <div className="flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-6 sm:px-16">
          {rowOne.map((item) => (
            <IntegrationCard key={item.name} name={item.name} />
          ))}
        </div>

        <div className="flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-6 sm:px-[calc(16px+210px)]">
          {rowTwo.map((item) => (
            <IntegrationCard key={item.name} name={item.name} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;