import { MessageSquare, Brain, Sparkles, CheckCircle2 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Tell AI your requirements",
      description: "Budget, city, lifestyle — just chat naturally.",
      icon: <MessageSquare className="w-6 h-6 text-white" />,
    },
    {
      number: "02",
      title: "AI understands your preferences",
      description: "It learns what matters most and filters noise.",
      icon: <Brain className="w-6 h-6 text-white" />,
    },
    {
      number: "03",
      title: "Get personalized recommendations",
      description: "Curated verified stays that actually fit you.",
      icon: <Sparkles className="w-6 h-6 text-white" />,
    },
    {
      number: "04",
      title: "Contact owner and move in",
      description: "Zero brokerage. Direct chat. Move-in ready.",
      icon: <CheckCircle2 className="w-6 h-6 text-white" />,
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center space-y-4 mb-16">
        <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          How It Works
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
          From chat to keys in 4 steps
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl">
          An intelligent flow designed to feel effortless.
        </p>
      </div>

      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-[44px] left-0 w-full h-[2px] bg-indigo-100 -z-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-4xl font-bold text-indigo-100">
                  {step.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-500">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
