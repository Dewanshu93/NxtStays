import { Building2, Home, GraduationCap, Briefcase, Users, Gem } from "lucide-react";

export default function Categories() {
  const categories = [
    {
      title: "PG",
      subtitle: "Shared & private rooms",
      icon: <Building2 className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
    },
    {
      title: "Apartment",
      subtitle: "1/2/3 BHK homes",
      icon: <Home className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
    },
    {
      title: "Student Housing",
      subtitle: "Near top colleges",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
    },
    {
      title: "Working Professional",
      subtitle: "Near tech parks",
      icon: <Briefcase className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
    },
    {
      title: "Family",
      subtitle: "Spacious & safe",
      icon: <Users className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
    },
    {
      title: "Premium Stay",
      subtitle: "Luxury living",
      icon: <Gem className="w-6 h-6 text-white" />,
      color: "bg-indigo-600",
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <span className="text-xs font-semibold text-indigo-600 tracking-wider uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          Categories
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900">
          Stays for every need
        </h2>
        <p className="text-slate-500 text-lg max-w-2xl">
          Whether you're a student, professional, or family — find the right fit.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <div
              className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mb-6`}
            >
              {category.icon}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              {category.title}
            </h3>
            <p className="text-sm text-slate-500">{category.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
