import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter,  CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MagicCard } from "@/components/ui/magic-card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { LocateIcon, Map } from "lucide-react";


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
  { label: "Any Budget", value: null },
  { label: "Under 10k", value: "Under 10k" },
  { label: "10k - 20k", value: "10k - 20k" },
  { label: "20k - 30k", value: "20k - 30k" },
  { label: "30k", value: "30k" },
]

const type = [
  { label: "Any Budget", value: null },
  { label: "Under 10k", value: "Under 10k" },
  { label: "10k - 20k", value: "10k - 20k" },
  { label: "20k - 30k", value: "20k - 30k" },
  { label: "30k", value: "30k" },
]

const movein = [
  { label: "Any Budget", value: null },
  { label: "Under 10k", value: "Under 10k" },
  { label: "10k - 20k", value: "10k - 20k" },
  { label: "20k - 30k", value: "20k - 30k" },
  { label: "30k", value: "30k" },
]

export default function ExploreStaysPage(){
    return (
        <div className="flex flex-col items-center justify-start h-full w-full p-6">
            
            <Card className="w-full border-none p-0 shadow-none">
      <MagicCard
        gradientColor={ "#D9D9D955"}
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
                            <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">City</CardTitle>
                            <Select items={budget}>
      <SelectTrigger className="w-full border-0 bg-transparent">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Cities</SelectLabel>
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
                            <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">City</CardTitle>
                            <Select items={type}>
      <SelectTrigger className="w-full border-0 bg-transparent">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Cities</SelectLabel>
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
                            <CardTitle className="text-xs tracking-[0.08em] font-semibold text-gray-500 uppercase">City</CardTitle>
                            <Select items={movein}>
      <SelectTrigger className="w-full border-0 bg-transparent">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Cities</SelectLabel>
          {movein.map((item) => (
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
                <ShimmerButton background="rgba(0, 0, 0, 1)">Shimmer Button</ShimmerButton>
            </div>
          </form>
        </CardContent>
        <CardFooter  className="border-border border-t p-4 [.border-t]:pt-4">
          <Button className="w-full">Sign In</Button>
        </CardFooter>
      </MagicCard>
    </Card>
        </div>
    )
}