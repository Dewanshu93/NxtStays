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
import { ChevronDownIcon, Heart, LocateIcon, Map } from "lucide-react";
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
  { label: "Under 10k", value: "Under 10k" },
  { label: "10k - 20k", value: "10k - 20k" },
  { label: "20k - 30k", value: "20k - 30k" },
  { label: "30k", value: "30k" },
]



export default function ExploreStaysPage() {
  const [open, onOpenChange] = useState(false);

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
        user?.office?.latitude,
        user?.office?.longitude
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
      <Spinner className="size-8 animate-spin" />
    );
  }
  return (
    <ScrollArea className="h-screen w-full">
      <div>
        <div className="flex flex-col items-center justify-start h-full w-full p-6">

          <Card className="w-full border-none p-0 shadow-none">
            <MagicCard
              gradientColor={"#D9D9D955"}
              className="p-0"
            >
              <CardContent className="p-4">
                <form>
                  <div className="grid grid-cols-5 gap-4">
                    <Card className="rounded-4xl">
                      <CardContent className="p-4 flex gap-4 ">
                        <Map className="size-5 text-indigo-500 bg-indigo-100 p-3 w-12 h-12 rounded-full" />
                        <div className="flex flex-col items-start justify-between w-full h-full gap-2">
                          <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">City</CardTitle>
                          <Select items={cities}>
                            <SelectTrigger className="w-full border-0 bg-transparent">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectLabel>Cities</SelectLabel>
                                {cities.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>

                      </CardContent>
                    </Card>
                    <Card className="rounded-4xl">
                      <CardContent className="p-4 flex gap-4 ">
                        <Map className="size-5 text-indigo-500 bg-indigo-100 p-3 w-12 h-12 rounded-full" />
                        <div className="flex flex-col items-start justify-between w-full h-full gap-2">
                          <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">Budget</CardTitle>
                          <Select items={budget}>
                            <SelectTrigger className="w-full border-0 bg-transparent">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectLabel>Budget</SelectLabel>
                                {budget.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>

                      </CardContent>
                    </Card>
                    <Card className="rounded-4xl">
                      <CardContent className="p-4 flex gap-4 ">
                        <Map className="size-5 text-indigo-500 bg-indigo-100 p-3 w-12 h-12 rounded-full" />
                        <div className="flex flex-col items-start justify-between w-full h-full gap-2">
                          <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">type</CardTitle>
                          <Select items={type}>
                            <SelectTrigger className="w-full border-0 bg-transparent">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectLabel>Type</SelectLabel>
                                {type.map((item) => (
                                  <SelectItem key={item.value} value={item.value}>
                                    {item.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>

                      </CardContent>
                    </Card>
                    <Card className="rounded-4xl">
                      <CardContent className="p-4 flex gap-4 ">
                        <Map className="size-5 text-indigo-500 bg-indigo-100 p-3 w-12 h-12 rounded-full" />
                        <div className="flex flex-col items-start justify-between w-full h-full gap-2">
                          <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">Move in</CardTitle>
                          <Popover>
                            <PopoverTrigger render={<Button variant={"outline"} data-empty={!date} className="w-[212px] justify-between text-left font-normal data-[empty=true]:text-muted-foreground">{date ? format(date, "PPP") : <span>Pick a date</span>}<ChevronDownIcon data-icon="inline-end" /></Button>} />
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

                      </CardContent>
                    </Card>
                    <ShimmerButton background="rgba(0, 0, 0, 1)">Search</ShimmerButton>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="border-border border-t p-4 [.border-t]:pt-4">
                <div className="flex items-center gap-4">
                  <p>Popular:</p>
                  <Badge>

                  </Badge>
                </div>
              </CardFooter>
            </MagicCard>
          </Card>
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