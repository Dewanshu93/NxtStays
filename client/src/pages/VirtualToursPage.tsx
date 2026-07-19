import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, PlayCircle, Eye, Star } from "lucide-react";

const mockTours = [
  {
    id: 1,
    title: "Penthouse with City View",
    location: "Jubilee Hills, Hyderabad",
    price: "₹65,000/mo",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
    views: "1.2k",
    rating: 4.9,
    type: "3BHK Apartment"
  },
  {
    id: 2,
    title: "Premium Coliving Space",
    location: "Koramangala, Bangalore",
    price: "₹22,000/mo",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
    views: "850",
    rating: 4.7,
    type: "Private Room"
  },
  {
    id: 3,
    title: "Luxury Studio Suite",
    location: "Bandra West, Mumbai",
    price: "₹45,000/mo",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
    views: "2.4k",
    rating: 4.8,
    type: "Studio"
  },
  {
    id: 4,
    title: "Minimalist Loft",
    location: "Cyber Hub, Gurgaon",
    price: "₹35,000/mo",
    image: "https://images.unsplash.com/photo-1502672260266-1c1cd2cb94bd?q=80&w=800&auto=format&fit=crop",
    views: "3.1k",
    rating: 5.0,
    type: "1BHK Loft"
  }
];

export default function VirtualToursPage() {
  return (
    <ScrollArea className="h-screen w-full bg-slate-950">
      <div className="max-w-6xl mx-auto p-6 py-12">
        <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-800 pb-6">
          <div>
            <Badge className="bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 border-0 mb-3">
              Premium Feature
            </Badge>
            <h1 className="text-4xl font-bold text-white mb-2">Virtual Tours</h1>
            <p className="text-slate-400">Experience properties in immersive 3D without leaving your home.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
              Filter by City
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mockTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden border-slate-800 bg-slate-900 shadow-2xl group cursor-pointer">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                  <Badge className="bg-black/50 backdrop-blur-md text-white border-0">
                    <Eye className="w-3 h-3 mr-1" /> {tour.views}
                  </Badge>
                  <Badge className="bg-black/50 backdrop-blur-md text-yellow-400 border-0">
                    <Star className="w-3 h-3 mr-1 fill-yellow-400" /> {tour.rating}
                  </Badge>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-12">
                  <Badge className="bg-indigo-600 hover:bg-indigo-700 border-0 mb-2">{tour.type}</Badge>
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{tour.title}</h3>
                      <div className="flex items-center gap-1 text-slate-300 text-sm">
                        <MapPin className="w-4 h-4" /> {tour.location}
                      </div>
                    </div>
                    <div className="text-xl font-bold text-indigo-400">
                      {tour.price}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
