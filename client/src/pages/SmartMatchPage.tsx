import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, MapPin } from "lucide-react";

export default function SmartMatchPage() {
  return (
    <div className="h-screen w-full bg-slate-50 flex flex-col items-center">
      <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col p-4 md:p-8">
        
        <div className="text-center mb-6 pt-6">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-indigo-200">
            <Bot className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Smart Match AI</h1>
          <p className="text-slate-500">I can help you find your perfect home in seconds. Tell me what you're looking for!</p>
        </div>

        <ScrollArea className="flex-1 w-full rounded-2xl border border-slate-200 bg-white shadow-sm p-2 mb-6">
          <div className="flex flex-col gap-6 p-4 md:p-6">
            
            {/* Bot Message */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-1 border border-indigo-200">
                <Bot className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="bg-slate-50 border border-slate-100 shadow-sm p-4 rounded-2xl rounded-tl-sm text-slate-700">
                Hi! 👋 I'm NxtStays AI. What kind of property are you looking for today?
              </div>
            </div>

            {/* User Message */}
            <div className="flex gap-4 flex-row-reverse">
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center shrink-0 mt-1">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="bg-indigo-600 shadow-md p-4 rounded-2xl rounded-tr-sm text-white">
                I'm looking for a 1BHK in Gachibowli under 15k, fully furnished.
              </div>
            </div>

            {/* Bot Message with Cards */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-1 border border-indigo-200">
                <Bot className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex flex-col gap-3 w-full">
                <div className="bg-slate-50 border border-slate-100 shadow-sm p-4 rounded-2xl rounded-tl-sm text-slate-700 w-fit">
                  Found some great options matching your criteria in Gachibowli! Take a look:
                </div>
                
                <div className="flex overflow-x-auto gap-4 pb-4 pt-1 w-full max-w-[800px] snap-x">
                  {/* Property Card 1 */}
                  <Card className="min-w-[260px] snap-center shrink-0 border-slate-200 shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=400&auto=format&fit=crop" className="h-36 w-full object-cover" />
                    <CardContent className="p-4">
                      <h4 className="font-bold text-slate-900 mb-1">Cozy 1BHK Flat</h4>
                      <p className="text-indigo-600 font-bold text-lg mb-2">₹14,500<span className="text-sm font-normal text-slate-500">/mo</span></p>
                      <div className="flex items-center text-slate-500 text-xs gap-1 mb-4">
                        <MapPin className="w-3 h-3" /> Gachibowli
                      </div>
                      <Button size="sm" className="w-full bg-slate-900 hover:bg-slate-800">View Details</Button>
                    </CardContent>
                  </Card>
                  
                  {/* Property Card 2 */}
                  <Card className="min-w-[260px] snap-center shrink-0 border-slate-200 shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1502672260266-1c1cd2cb94bd?q=80&w=400&auto=format&fit=crop" className="h-36 w-full object-cover" />
                    <CardContent className="p-4">
                      <h4 className="font-bold text-slate-900 mb-1">Fully Furnished 1BHK</h4>
                      <p className="text-indigo-600 font-bold text-lg mb-2">₹15,000<span className="text-sm font-normal text-slate-500">/mo</span></p>
                      <div className="flex items-center text-slate-500 text-xs gap-1 mb-4">
                        <MapPin className="w-3 h-3" /> Telecom Nagar, Gachibowli
                      </div>
                      <Button size="sm" className="w-full bg-slate-900 hover:bg-slate-800">View Details</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

          </div>
        </ScrollArea>

        <div className="w-full relative shadow-sm rounded-full bg-white">
          <Input 
            placeholder="Type your requirements here... e.g. 'PG in Madhapur for men'" 
            className="w-full h-14 pl-6 pr-14 rounded-full border-slate-300 focus-visible:ring-indigo-500 text-base"
          />
          <Button size="icon" className="absolute right-2 top-2 rounded-full bg-indigo-600 hover:bg-indigo-700 h-10 w-10 transition-transform hover:scale-105">
            <Send className="w-5 h-5 text-white ml-0.5" />
          </Button>
        </div>
        
        <div className="flex gap-2 justify-center mt-6 flex-wrap">
          <Badge variant="outline" className="text-slate-600 cursor-pointer hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 py-1.5 px-4 rounded-full transition-colors">Coliving spaces in Bangalore</Badge>
          <Badge variant="outline" className="text-slate-600 cursor-pointer hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 py-1.5 px-4 rounded-full transition-colors">Pet friendly 2BHK</Badge>
          <Badge variant="outline" className="text-slate-600 cursor-pointer hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 py-1.5 px-4 rounded-full transition-colors">Zero brokerage flats</Badge>
        </div>

      </div>
    </div>
  );
}
