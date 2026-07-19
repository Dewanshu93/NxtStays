import { Brain, ShieldCheck, CheckCircle2, MessageSquare, MapPin, Search } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "AI Recommendations",
      description: "Chat-based discovery that understands context, not just filters.",
      icon: <Brain className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: "Verified Listings",
      description: "Every property is manually inspected and re-verified monthly.",
      icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: "Zero Brokerage",
      description: "Direct connect with owners. No hidden fees, ever.",
      icon: <CheckCircle2 className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: "Review Summaries",
      description: "AI reads hundreds of reviews and gives you the essence.",
      icon: <MessageSquare className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: "Safe Localities",
      description: "Neighborhood safety scores, commute maps, and nearby essentials.",
      icon: <MapPin className="w-5 h-5 text-indigo-600" />,
    },
    {
      title: "Smart Search",
      description: "Semantic filters — 'quiet PG near a metro under 12k' just works.",
      icon: <Search className="w-5 h-5 text-indigo-600" />,
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Why NxtStays
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
          Built to make finding a home effortless
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl">
          A modern platform designed around trust, intelligence, and speed.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
