import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Mail, MessageCircle, FileText, Phone } from "lucide-react";

export default function HelpPage() {
  return (
    <ScrollArea className="h-screen w-full bg-slate-50/50">
      <div className="max-w-4xl mx-auto p-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">How can we help you?</h1>
          <div className="max-w-xl mx-auto relative shadow-sm rounded-full bg-white">
            <Input 
              placeholder="Search for articles, guides, or FAQs..." 
              className="w-full h-14 pl-12 pr-6 rounded-full border-slate-300 focus-visible:ring-indigo-500 text-base"
            />
            <Search className="absolute left-4 top-4 w-6 h-6 text-slate-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="border-slate-200 shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 mb-1">Knowledge Base</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Read detailed articles on how to use Smart Match, apply for properties, and find roommates.</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm hover:border-indigo-300 transition-colors cursor-pointer group">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 mb-1">Live Chat Support</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Chat with our support team in real-time to resolve any issues with your bookings.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {[
              { q: "How does the Smart Match AI work?", a: "Our AI analyzes your exact requirements (budget, locality, amenities) and instantly cross-references them with our verified database to find your perfect home." },
              { q: "Is the token advance refundable?", a: "Yes, the token advance is 100% refundable if the property owner rejects your application. If you cancel the application, standard cancellation policies apply." },
              { q: "How do I contact a potential roommate?", a: "Once you find a profile you like on the Roommate Finder, click 'Connect' to send them a secure message request within the platform." }
            ].map((faq, i) => (
              <Card key={i} className="border-slate-200 shadow-sm">
                <CardContent className="p-6">
                  <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
                  <p className="text-slate-600 text-sm">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-12 bg-slate-900 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">Still need help?</h3>
          <p className="text-slate-400 mb-6 max-w-md mx-auto">Our support team is available 24/7 to assist you with any questions or concerns.</p>
          <div className="flex justify-center gap-4">
            <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2"><Phone className="w-4 h-4"/> Call Us</Button>
            <Button variant="outline" className="border-slate-700 hover:bg-slate-800 text-slate-300 gap-2"><Mail className="w-4 h-4"/> Email Support</Button>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
