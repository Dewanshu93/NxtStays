import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

import { useAuth } from "@/context/AuthContext";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { CreditCard, Bell, User, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("account");

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && ["account", "billing", "notifications"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  return (
    <ScrollArea className="h-screen w-full bg-slate-50/50">
      <div className="max-w-4xl mx-auto p-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500 mt-2">Manage your account settings and preferences.</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-slate-200/50 p-1">
            <TabsTrigger value="account" className="data-[state=active]:bg-white data-[state=active]:shadow-sm"><User className="w-4 h-4 mr-2" /> Account</TabsTrigger>
            <TabsTrigger value="billing" className="data-[state=active]:bg-white data-[state=active]:shadow-sm"><CreditCard className="w-4 h-4 mr-2" /> Billing</TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-white data-[state=active]:shadow-sm"><Bell className="w-4 h-4 mr-2" /> Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="account">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Account Details</CardTitle>
                <CardDescription>Update your personal information and profile settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user?.name || "John Doe"} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={user?.email || "john@example.com"} />
                </div>
                <div className="space-y-1 pt-4">
                  <h4 className="font-medium text-sm text-slate-900 mb-2">Profile Picture</h4>
                  <div className="flex items-center gap-4">
                    <img src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "User")}`} alt="Avatar" className="w-16 h-16 rounded-full border border-slate-200" />
                    <Button variant="outline" size="sm">Change Avatar</Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-slate-100 pt-6 mt-2">
                <Button className="bg-indigo-600 hover:bg-indigo-700">Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Manage your saved cards and payment history for token advances and rent.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded shadow-sm border border-slate-100">
                      <CreditCard className="text-indigo-600 w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Visa ending in 4242</p>
                      <p className="text-sm text-slate-500">Expires 12/28</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-indigo-600 border-indigo-200 bg-indigo-50"><CheckCircle2 className="w-3 h-3 mr-1" /> Default</Badge>
                </div>
                <Button variant="outline" className="w-full border-dashed border-2 py-8 text-slate-500 hover:text-indigo-600 hover:border-indigo-300">
                  + Add New Payment Method
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Control how and when NxtStays communicates with you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Application Updates</h4>
                    <p className="text-sm text-slate-500">Get notified when an owner approves or rejects your request.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Smart Match Alerts</h4>
                    <p className="text-sm text-slate-500">Receive emails when new properties match your AI search criteria.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600" />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-slate-900">Roommate Requests</h4>
                    <p className="text-sm text-slate-500">Get a notification when someone wants to connect with you.</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600" />
                </div>
              </CardContent>
              <CardFooter className="border-t border-slate-100 pt-6 mt-2">
                <Button className="bg-indigo-600 hover:bg-indigo-700">Save Preferences</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ScrollArea>
  );
}
