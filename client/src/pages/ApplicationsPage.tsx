import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MapPin, Calendar, Clock, CheckCircle, XCircle } from "lucide-react";

const mockApplications = [
  {
    id: 1,
    title: "Luxury 2BHK in Gachibowli",
    locality: "Gachibowli, Hyderabad",
    price: "₹25,000/mo",
    status: "Pending Approval",
    date: "12 Oct 2026",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Premium PG for Men",
    locality: "Madhapur, Hyderabad",
    price: "₹12,000/mo",
    status: "Approved",
    date: "10 Oct 2026",
    image: "https://images.unsplash.com/photo-1502672260266-1c1cd2cb94bd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Cozy Studio Apartment",
    locality: "Kondapur, Hyderabad",
    price: "₹18,000/mo",
    status: "Rejected",
    date: "05 Oct 2026",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
  }
];

export default function ApplicationsPage() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Approved": return <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200"><CheckCircle className="w-3 h-3 mr-1" /> Approved</Badge>;
      case "Rejected": return <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-red-200"><XCircle className="w-3 h-3 mr-1" /> Rejected</Badge>;
      default: return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-yellow-200"><Clock className="w-3 h-3 mr-1" /> Pending Approval</Badge>;
    }
  };

  return (
    <ScrollArea className="h-screen w-full bg-slate-50/50">
      <div className="max-w-5xl mx-auto p-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">My Applications</h1>
          <p className="text-slate-500 mt-2">Track the status of your rental applications and bookings.</p>
        </div>

        <div className="space-y-4">
          {mockApplications.map((app) => (
            <Card key={app.id} className="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-64 h-48 sm:h-auto shrink-0 relative">
                  <img src={app.image} alt={app.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3">
                    {getStatusBadge(app.status)}
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-900">{app.title}</h3>
                      <span className="font-bold text-indigo-600 text-lg">{app.price}</span>
                    </div>
                    <div className="flex items-center text-slate-500 text-sm mb-4 gap-4">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {app.locality}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Applied on {app.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3 mt-4 sm:mt-0">
                    <Button variant="outline">Contact Owner</Button>
                    {app.status === "Approved" && (
                      <Button className="bg-indigo-600 hover:bg-indigo-700">Pay Token Amount</Button>
                    )}
                    {app.status === "Pending Approval" && (
                      <Button variant="secondary">Cancel Application</Button>
                    )}
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}
