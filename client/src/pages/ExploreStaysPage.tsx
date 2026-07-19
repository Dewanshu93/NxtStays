import { properties } from "@/data/content"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MagicCard } from "@/components/ui/magic-card";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ChevronDownIcon, Heart, MapPin, Wallet, Building2, Calendar as CalendarIcon, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { getProperties } from "@/services/property.service";
import { Spinner } from "@/components/ui/spinner";
import { getSavedProperties, removeSavedProperty, saveProperty, toggleSavedProperty } from "@/services/savedProperties.service";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import ViewDetailsDialog from "@/components/ViewDetailsDialog";
import LoadingScreen from "@/components/LoadingScreen";



const cities = [
  { label: "Any City", value: null },
  { label: "Hyderabad", value: "Hyderabad" },
  { label: "Pune", value: "Pune" },
  { label: "Delhi", value: "Delhi" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Chennai", value: "Chennai" },
  { label: "Bangalore", value: "Bangalore" },
]

const budget = [
  { label: "5k-50k", value: null },
  { label: "Under 10k", value: "Under 10k" },
  { label: "10k - 20k", value: "10k - 20k" },
  { label: "20k - 30k", value: "20k - 30k" },
  { label: "30k", value: "30k" },
]

const type = [
  { label: "PG/Apartment", value: null },
  { label: "PG", value: "PG" },
  { label: "Apartment", value: "Apartment" },
  { label: "Student Housing", value: "Student Housing" },
]



export default function ExploreStaysPage() {
  const [open, onOpenChange] = useState(false);

  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");

  const [properties, setProperties] = useState<Property[]>([]);
  const [savedProperties, setSavedProperties] = useState<Set<string>>(
    new Set()
  );
  const [loading, setLoading] = useState(true);
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // if (!user?.office) return;
    const loadData = async () => {
      await Promise.all([
        fetchProperties(),
        fetchSavedProperties(),
      ]);
    };

    loadData();
  }, [user]);

  const fetchProperties = async () => {
    // if (!user?.office) return;

    try {
      setLoading(true);

      const res = await getProperties(
        user?.office?.latitude || null,
        user?.office?.longitude || null,
        selectedCity || null,
        selectedBudget || null,
        selectedType || null
      );

      setProperties(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedProperties = async () => {
    try {
      const res = await getSavedProperties();

      const ids = new Set(
        res.data.map((item: any) => item.property._id)
      );

      setSavedProperties(ids);
    } catch (error) {
      console.error("Failed to fetch saved properties", error);
    }
  };



  const handleSave = async (propertyId: string) => {
    if (!user) {
      toast.info("Please login to save properties.");
      navigate("/login");
      return;
    }

    try {
      const res = await toggleSavedProperty(propertyId);

      setSavedProperties((prev) => {
        const updated = new Set(prev);

        if (res.saved) {
          updated.add(propertyId);
          toast.success("Property saved successfully!");
        } else {
          updated.delete(propertyId);
          toast.info("Property removed from saved list.");
        }

        return updated;
      });
    } catch (error) {
      console.error(error);
    }
  };


  if (loading) {
    return (
      <LoadingScreen />
    );
  }
  return (
    <ScrollArea className="h-screen w-full">
      <div>
        <div className="flex flex-col items-center justify-start h-full w-full p-6">

          <div className="w-full max-w-6xl mx-auto bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-3 mb-6">
            <div className="flex flex-col lg:flex-row items-center gap-3">
              {/* City */}
              <div className="flex-1 w-full border border-slate-100 rounded-2xl p-3 flex items-center gap-4 hover:border-slate-200 transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                   <MapPin className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="flex flex-col flex-1">
                   <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-1">City</span>
                   <Select value={selectedCity} onValueChange={setSelectedCity}>
                     <SelectTrigger className="border-0 bg-transparent p-0 h-auto font-semibold text-slate-700 shadow-none focus:ring-0 [&>svg]:text-slate-400">
                       <SelectValue placeholder="Any city" />
                     </SelectTrigger>
                     <SelectContent>
                       <SelectGroup>
                         {cities.map((item) => (
                           <SelectItem key={item.value || "any"} value={item.value || "any"}>
                             {item.label}
                           </SelectItem>
                         ))}
                       </SelectGroup>
                     </SelectContent>
                   </Select>
                </div>
              </div>

              {/* Budget */}
              <div className="flex-1 w-full border border-slate-100 rounded-2xl p-3 flex items-center gap-4 hover:border-slate-200 transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                   <Wallet className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="flex flex-col flex-1">
                   <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-1">Budget</span>
                   <Select value={selectedBudget} onValueChange={setSelectedBudget}>
                     <SelectTrigger className="border-0 bg-transparent p-0 h-auto font-semibold text-slate-700 shadow-none focus:ring-0 [&>svg]:text-slate-400">
                       <SelectValue placeholder="Any budget" />
                     </SelectTrigger>
                     <SelectContent>
                       <SelectGroup>
                         {budget.map((item) => (
                           <SelectItem key={item.value || "any"} value={item.value || "any"}>
                             {item.label}
                           </SelectItem>
                         ))}
                       </SelectGroup>
                     </SelectContent>
                   </Select>
                </div>
              </div>

              {/* Type */}
              <div className="flex-1 w-full border border-slate-100 rounded-2xl p-3 flex items-center gap-4 hover:border-slate-200 transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                   <Building2 className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="flex flex-col flex-1">
                   <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-1">Type</span>
                   <Select value={selectedType} onValueChange={setSelectedType}>
                     <SelectTrigger className="border-0 bg-transparent p-0 h-auto font-semibold text-slate-700 shadow-none focus:ring-0 [&>svg]:text-slate-400">
                       <SelectValue placeholder="Any type" />
                     </SelectTrigger>
                     <SelectContent>
                       <SelectGroup>
                         {type.map((item) => (
                           <SelectItem key={item.value || "any"} value={item.value || "any"}>
                             {item.label}
                           </SelectItem>
                         ))}
                       </SelectGroup>
                     </SelectContent>
                   </Select>
                </div>
              </div>

              {/* Move In */}
              <div className="flex-1 w-full border border-slate-100 rounded-2xl p-3 flex items-center gap-4 hover:border-slate-200 transition-colors">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
                   <CalendarIcon className="w-5 h-5 text-indigo-500" />
                </div>
                <div className="flex flex-col flex-1">
                   <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-1">Move-in</span>
                   <Popover>
                     <PopoverTrigger className="border-0 bg-transparent p-0 h-auto font-semibold text-slate-700 shadow-none text-left flex justify-between items-center w-full">
                       {date ? format(date, "dd-MM-yyyy") : "dd-mm-yyyy"}
                       <CalendarIcon className="w-4 h-4 text-slate-400" />
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0" align="start">
                       <Calendar
                         mode="single"
                         selected={date}
                         onSelect={setDate}
                         defaultMonth={date}
                       />
                     </PopoverContent>
                   </Popover>
                </div>
              </div>

              {/* Search Button */}
              <button 
                onClick={fetchProperties}
                className="w-full lg:w-[160px] h-14 lg:h-[76px] bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center gap-2 text-white font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                <Search className="w-5 h-5" />
                Search
              </button>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 mt-4 ml-4 pb-2">
              <span className="text-sm font-semibold text-slate-500">Popular:</span>
              {["Hyderabad", "Bangalore", "Pune", "Mumbai", "Chennai"].map((city) => (
                <Badge key={city} variant="outline" className="rounded-full px-4 py-1 text-slate-600 font-medium border-slate-200 hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedCity(city)}>
                  {city}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-start gap-4 w-full">
          <Badge className="uppercase text-xs tracking-[0.08em] font-semibold text-gray-500 bg-transparent border border-gray-300 p-3 rounded-full">
            Featured
          </Badge>
          <DiaTextReveal
            className="text-4xl font-bold tracking-tight"
            colors={["#f97316", "#eab308", "#22c55e", "#3b82f6", "#a855f7"]}
            delay={0.35}
            duration={2.4}
            text="Handpicked properties, ready to move in"
          />
          <p className="text-center text-gray-600">
            Every listing is verified by our team and rated by real residents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full p-6">
          {properties.map((property) => {
            const isSaved = savedProperties.has(property._id);
            console.log(property);

            return (
              <MagicCard
                key={property._id}
                className="rounded-2xl relative"
                gradientColor="#D9D9D955"
              >
                {/* Heart Button */}
                <div className="flex items-center justify-between">
                  <Badge className="absolute top-3 left-3 bg-amber-600 p-3">
                    {property.distance} km away
                  </Badge>
                  <button
                    onClick={() => handleSave(property._id)}
                    className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow hover:scale-110 transition"
                  >
                    <Heart
                      size={22}
                      className={`transition ${isSaved
                        ? "fill-red-500 text-red-500"
                        : "text-gray-500"
                        }`}
                    />
                  </button>
                </div>

                <img
                  src={property.images?.[0]}
                  alt={property.title}
                  className="w-full h-48 object-cover rounded-t-2xl"
                />

                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">
                      {property.title}
                    </h3>

                    <Badge className="bg-indigo-100 text-indigo-800">
                      ⭐ {property.rating}
                    </Badge>
                  </div>

                  <p className="text-gray-600 text-xs">
                    {property.locality}, {property.city}
                  </p>

                  <p className="text-gray-600">
                    {property.propertyType}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <p className="text-gray-800 font-bold">
                      {property.price}
                    </p>

                    <Button variant="secondary" size="sm" onClick={() => onOpenChange(true)}>
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </MagicCard>
            );
          })}
        </div>
      </div>
      <ViewDetailsDialog open={open} onOpenChange={onOpenChange} />

    </ScrollArea>
  )
}