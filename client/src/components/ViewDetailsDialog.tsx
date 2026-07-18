import {
  Bath,
  BedDouble,
  ChevronLeftIcon,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { Card, CardContent } from "./ui/card";

export default function ViewDetailsDialog({
  open,
  onOpenChange,
}: any) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="mb-8 flex h-[calc(100vh-2rem)] min-w-[calc(100vw-2rem)] flex-col gap-0 p-0">

        <DialogHeader className="border-b px-6 py-5">
          <DialogTitle className="text-xl">
            Property Details
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 overflow-hidden">
          <div className="grid grid-cols-12 gap-8 p-6">

            <div className="col-span-8">

              <div className="grid grid-cols-12 gap-4">

                <div className="relative col-span-8">
                  <Badge className="absolute left-4 top-4 z-10 bg-orange-500">
                    5.6 km Away
                  </Badge>

                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute right-4 top-4 rounded-full"
                  >
                    <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                  </Button>

                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                    <img
                      src="/property1.jpg"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="col-span-4 flex flex-col gap-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="aspect-video overflow-hidden rounded-xl bg-muted"
                    >
                      <img
                        src={`/property${i + 1}.jpg`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>

              </div>



              <Tabs
                defaultValue="overview"
                className="mt-8"
              >
                <TabsList className="bg-transparent p-0 gap-8 h-auto">

                  <TabsTrigger value="overview">
                    Overview
                  </TabsTrigger>

                  <TabsTrigger value="amenities">
                    Amenities
                  </TabsTrigger>

                  <TabsTrigger value="location">
                    Location
                  </TabsTrigger>

                  <TabsTrigger value="reviews">
                    Reviews
                  </TabsTrigger>

                  <TabsTrigger value="rules">
                    House Rules
                  </TabsTrigger>

                </TabsList>

                <TabsContent
                  value="overview"
                  className="mt-8 space-y-6"
                >
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-lg font-semibold">
                        About Property
                      </h3>

                      <p className="text-muted-foreground">
                        Spacious premium PG with attached washrooms,
                        high-speed WiFi, daily housekeeping,
                        delicious food and 24/7 security.
                      </p>

                      <div className="grid grid-cols-3 gap-5">

                        <div className="rounded-xl border p-4">
                          <BedDouble className="mb-3 h-6 w-6 text-primary" />
                          <p className="font-medium">2 Beds</p>
                        </div>

                        <div className="rounded-xl border p-4">
                          <Bath className="mb-3 h-6 w-6 text-primary" />
                          <p className="font-medium">2 Bathrooms</p>
                        </div>

                        <div className="rounded-xl border p-4">
                          <MapPin className="mb-3 h-6 w-6 text-primary" />
                          <p className="font-medium">
                            Hitech City
                          </p>
                        </div>

                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="amenities">
                  Amenities Section
                </TabsContent>

                <TabsContent value="location">
                  Google Map
                </TabsContent>

                <TabsContent value="reviews">
                  Reviews
                </TabsContent>

                <TabsContent value="rules">
                  House Rules
                </TabsContent>

              </Tabs>

            </div>



            <div className="col-span-4">

              <div className="sticky top-4 space-y-6">

                <Badge
                  variant="secondary"
                  className="rounded-full"
                >
                  <ShieldCheck className="mr-1 h-3 w-3" />
                  AI Verified
                </Badge>

                <div>
                  <h2 className="text-3xl font-bold">
                    Luxury Boys PG
                  </h2>

                  <div className="mt-3 flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    Hitech City, Hyderabad
                  </div>
                </div>

                <div className="flex gap-6">

                  <div>
                    <div className="text-lg font-semibold">
                      2
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Beds
                    </div>
                  </div>

                  <div>
                    <div className="text-lg font-semibold">
                      2
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Baths
                    </div>
                  </div>

                  <div>
                    <div className="text-lg font-semibold">
                      1200
                    </div>
                    <div className="text-sm text-muted-foreground">
                      sqft
                    </div>
                  </div>

                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge>WiFi</Badge>
                  <Badge>AC</Badge>
                  <Badge>Parking</Badge>
                  <Badge>Food</Badge>
                </div>

                <div>
                  <div className="text-4xl font-bold">
                    ₹8,500
                    <span className="text-lg font-normal text-muted-foreground">
                      /month
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Security Deposit ₹8,500
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6">

                    <div className="flex items-center justify-between">

                      <div>
                        <h3 className="text-3xl font-bold">
                          4.8
                        </h3>

                        <p className="text-muted-foreground">
                          Excellent
                        </p>
                      </div>

                      <Star className="fill-yellow-400 text-yellow-400" />

                    </div>

                    <p className="mt-4 text-sm text-muted-foreground">
                      128 Reviews
                    </p>

                  </CardContent>
                </Card>

                <Button className="w-full">
                  Contact Owner
                </Button>

              </div>

            </div>

          </div>
        </ScrollArea>


        <DialogFooter className="border-t px-6 py-4">

          <DialogClose asChild>
            <Button variant="outline">
              <ChevronLeftIcon className="mr-2 h-4 w-4" />
              Back
            </Button>
          </DialogClose>

          <Button>
            Save Property
          </Button>

        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}