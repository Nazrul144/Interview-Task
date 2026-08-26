import Marquee from "react-fast-marquee";

const testimonials = [
  {
    name: "Richard",
    role: "Community Organiser",
    quote:
      "This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.",
    company: "Nestlé",
    initials: "R",
    avatarBg: "bg-gray-300",
  },
  {
    name: "Richard",
    role: "Community Organiser",
    quote:
      "This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.",
    company: "Nestlé",
    initials: "R",
    avatarBg: "bg-gray-300",
  },
  {
    name: "Rudra Ghosh",
    role: "Community Organiser",
    quote:
      "This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.",
    company: "Nestlé",
    initials: "RG",
    avatarBg: "bg-amber-800",
  },
  {
    name: "Richard",
    role: "Community Organiser",
    quote:
      "This platform completely changed how our support team operates. From intelligent workflows to real-time analytics everything is designed to scale. We now handle more than double the number of support tickets with the same team compromising service quality.",
    company: "Nestlé",
    initials: "R",
    avatarBg: "bg-gray-700",
  },
];

const Testimonial = () => {
  return (
    <div>
      <div className="lg:flex gap-16 xl:gap-64 justify-center items-start mt-12 px-6 lg:px-0">

        <div>
          <h3 className="font-bold text-gray-500">Testimonials</h3>
          <h1 className="text-3xl sm:text-4xl font-bold max-w-md leading-tight mt-1">
            Experiences shared by our customers
          </h1>
        </div>

        <div>
          {/* Input box for subscription */}
          <div className="items-center justify-between w-full max-w-[520px] mx-auto mt-8 mb-10 p-2 rounded-full bg-gray-100 hidden lg:flex">
            <input
              className="flex-1 bg-transparent px-4 py-2 outline-none text-gray-700 placeholder-gray-500"
              type="text"
              placeholder="What's your work finance"
            />
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold whitespace-nowrap">
              See how default works
            </button>
          </div>
        </div>

      </div>

      {/* Testimonial cards */}
      <Marquee>
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory mt-10 px-6 sm:px-10 lg:px-[8vw] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="snap-center shrink-0 w-[85vw] sm:w-[420px] rounded-2xl border border-gray-200 shadow-sm bg-white p-5 flex flex-col"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-full ${t.avatarBg} text-white flex items-center justify-center font-semibold text-sm shrink-0`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 leading-tight">{t.name}</p>
                    <p className="text-sm text-gray-500 leading-tight">{t.role}</p>
                  </div>
                </div>
                <span className="text-blue-700 font-bold italic text-lg shrink-0 ml-2">
                  {t.company}
                </span>
              </div>

              <div className="bg-gray-50 rounded-xl mt-5 p-5 flex-1">
                <p className="text-gray-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      </Marquee>
    </div>
  );
};

export default Testimonial;