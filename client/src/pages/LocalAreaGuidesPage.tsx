import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, Train, Coffee, ShieldCheck, ArrowRight } from "lucide-react";

const mockGuides = [
  {
    id: 1,
    name: "Gachibowli",
    city: "Hyderabad",
    description: "The heart of Hyderabad's IT corridor. Excellent for tech professionals with high-end apartments and bustling nightlife.",
    safetyScore: "9.2",
    commuteScore: "8.5",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
    tags: ["IT Hub", "Premium", "Nightlife"],
    highlights: ["DLF Cyber City", "Bio-Diversity Park", "AIG Hospitals"]
  },
  {
    id: 2,
    name: "Koramangala",
    city: "Bangalore",
    description: "Startup hub of India with a vibrant culture, amazing cafes, and tree-lined streets. Perfect for young professionals and students.",
    safetyScore: "8.8",
    commuteScore: "7.5",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=800&auto=format&fit=crop",
    tags: ["Startups", "Cafes", "Youthful"],
    highlights: ["Forum Mall", "Sony World Junction", "100ft Road"]
  },
  {
    id: 3,
    name: "Bandra West",
    city: "Mumbai",
    description: "The Queen of Suburbs. Known for its heritage architecture, sea-facing promenades, and cosmopolitan lifestyle.",
    safetyScore: "9.5",
    commuteScore: "8.0",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=800&auto=format&fit=crop",
    tags: ["Sea View", "Heritage", "Cosmopolitan"],
    highlights: ["Carter Road", "Bandstand", "Linking Road"]
  }
];

export default function LocalAreaGuidesPage() {
  return (
    <ScrollArea className="h-screen w-full bg-slate-50/50">
      <div className="max-w-5xl mx-auto p-6 py-12">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">Local Area Guides</h1>
          <p className="text-slate-500 text-lg">Explore neighborhoods with AI-driven insights on safety, commute, and lifestyle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockGuides.map((guide) => (
            <Card key={guide.id} className="overflow-hidden border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="relative h-48 overflow-hidden shrink-0">
                <img 
                  src={guide.image} 
                  alt={guide.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold">{guide.name}</h3>
                  <div className="flex items-center gap-1 text-white/80 text-sm">
                    <MapPin className="w-3 h-3" /> {guide.city}
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex gap-2 mb-4">
                  {guide.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {guide.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-green-50 p-3 rounded-xl border border-green-100">
                    <div className="flex items-center gap-2 text-green-700 font-semibold mb-1">
                      <ShieldCheck className="w-4 h-4" /> Safety
                    </div>
                    <div className="text-2xl font-bold text-green-800">{guide.safetyScore}<span className="text-sm text-green-600 font-normal">/10</span></div>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-2 text-blue-700 font-semibold mb-1">
                      <Train className="w-4 h-4" /> Commute
                    </div>
                    <div className="text-2xl font-bold text-blue-800">{guide.commuteScore}<span className="text-sm text-blue-600 font-normal">/10</span></div>
                  </div>
                </div>

                <div className="mt-auto">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Nearby Essentials</span>
                  <ul className="space-y-2 mb-6">
                    {guide.highlights.map(highlight => (
                      <li key={highlight} className="flex items-center gap-2 text-sm text-slate-600">
                        <Coffee className="w-4 h-4 text-slate-400" /> {highlight}
                      </li>
                    ))}
                  </ul>
                  
                  <Button className="w-full bg-slate-900 hover:bg-slate-800">
                    Explore Properties <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
