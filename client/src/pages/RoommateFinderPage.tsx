import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, MessageSquare, Briefcase, GraduationCap, Sparkles } from "lucide-react";

const mockRoommates = [
  {
    id: 1,
    name: "Rahul Sharma",
    age: 24,
    occupation: "Software Engineer",
    lookingIn: "Gachibowli, Hitec City",
    budget: "₹10k - ₹15k",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    traits: ["Non-smoker", "Early Bird", "Techie"],
    type: "Professional"
  },
  {
    id: 2,
    name: "Sneha Reddy",
    age: 22,
    occupation: "Student at IIIT",
    lookingIn: "Kondapur, Madhapur",
    budget: "₹8k - ₹12k",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    traits: ["Vegetarian", "Night Owl", "Pet Lover"],
    type: "Student"
  },
  {
    id: 3,
    name: "Amit Patel",
    age: 26,
    occupation: "Marketing Manager",
    lookingIn: "Jubilee Hills, Banjara Hills",
    budget: "₹15k - ₹25k",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    traits: ["Gym Rat", "Clean Freak", "Weekend Traveler"],
    type: "Professional"
  },
  {
    id: 4,
    name: "Priya Singh",
    age: 23,
    occupation: "Designer",
    lookingIn: "Kukatpally, KPHB",
    budget: "₹10k - ₹14k",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    traits: ["Creative", "Foodie", "Non-smoker"],
    type: "Professional"
  }
];

export default function RoommateFinderPage() {
  return (
    <ScrollArea className="h-screen w-full bg-slate-50/50">
      <div className="max-w-6xl mx-auto p-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-100 border-0">
                <Sparkles className="w-3 h-3 mr-1" /> New Feature
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Roommate Finder</h1>
            <p className="text-slate-500 mt-2">Find compatible flatmates who match your vibe and budget.</p>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700">Create My Profile</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockRoommates.map((person) => (
            <Card key={person.id} className="border-slate-200 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col">
              <div className="p-6 pb-4 flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <img src={person.avatar} alt={person.name} className="w-16 h-16 rounded-full object-cover border-2 border-indigo-50" />
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{person.name}, {person.age}</h3>
                    <div className="flex items-center text-sm text-slate-500 gap-1">
                      {person.type === "Professional" ? <Briefcase className="w-3 h-3" /> : <GraduationCap className="w-3 h-3" />}
                      <span>{person.occupation}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Looking in</span>
                    <div className="flex items-start text-sm text-slate-700 gap-1">
                      <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{person.lookingIn}</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Budget</span>
                    <div className="font-semibold text-slate-700">{person.budget}</div>
                  </div>
                  
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Vibe Check</span>
                    <div className="flex flex-wrap gap-2">
                      {person.traits.map(trait => (
                        <Badge key={trait} variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200 font-medium">
                          {trait}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 pt-0 border-t border-slate-100 mt-auto bg-slate-50/50">
                <Button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 gap-2">
                  <MessageSquare className="w-4 h-4" /> Connect
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
