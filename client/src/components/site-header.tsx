import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog"
import { Button } from "./ui/button"
import { ScrollArea } from "./ui/scroll-area"
import { useEffect, useState } from "react"
import OfficeLocationPicker from "./OfficeLocationPicker"
import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group"
import { ChevronLeftIcon, House, LoaderCircleIcon, SearchIcon } from "lucide-react"
import { Select, SelectContent, SelectGroup, SelectItem } from "./ui/select"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "./ui/combobox"
import { updateOffice } from "@/services/auth.service"
import { useAuth } from "@/context/AuthContext"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

export function SiteHeader() {
  const {user}=useAuth()
  const navigate=useNavigate()
  

  const [office, setOffice] = useState({
      lat: 0,
      lng: 0,
    });
    const [isLoading,setIsLoading]=useState(true);
    const [selectedOffice, setSelectedOffice] = useState<any>(null);
    const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedPosition, setSelectedPosition] =
    useState<[number, number]>([
      17.4474,
      78.3762,
    ]);
  

    useEffect(() => {
  if (!user?.office) {
    setSelectedOffice(null);
    return;
  }

  setSelectedOffice({
    display_name: user.office.name,
  });

  const lat = user.office.latitude || 17.4474;
  const lng = user.office.longitude || 78.3762;

  setOffice({
    lat,
    lng,
  });

  setSelectedPosition([lat, lng]);
}, [user]);

    function selectOffice(office: any) {
  const lat = Number(office.lat) || 17.4474;
  const lng = Number(office.lon) || 78.3762;

  setSelectedOffice(office);

  setOffice({
    lat,
    lng,
  });

  setSelectedPosition([lat, lng]);
}
  
  async function searchOffice(value: string) {
    setQuery(value);
  
    if (value.length < 3) {
      setResults([]);
      return;
    }
  
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
    const res = await fetch(
      `${apiUrl}/geocode/search?q=${encodeURIComponent(value)}`
    );
  
    const data = await res.json();
  
    setResults(data);
    setIsLoading(false);
  }
  const handleSaveOffice = async () => {
  try {
    await updateOffice(
      selectedOffice.display_name,
      office.lat,
      office.lng
    );

    toast.success("Office saved successfully!");
  } catch (error) {
    console.error(error);
  }
};
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 h-4 data-vertical:self-auto"
        />
        <div className="flex items-center gap-2 justify-between w-full">
          <div className="flex items-center gap-2">
            <House className="size-5!" />
              <span className="text-base font-semibold">NXT<span className="text-indigo-500 text-2xl">Stays</span></span>
          </div>
          <Dialog>
             <DialogTrigger asChild>
    <Button
        variant="outline"
        className="truncate max-w-[150px] sm:max-w-[250px] md:max-w-xs"
        onClick={(e) => {
          if (!user) {
            e.preventDefault(); // Don't open the dialog
            navigate("/login");
          }
        }}
      >
        {!selectedOffice?.display_name
      ? "📍 Locate your Office"
      : selectedOffice.display_name}

      </Button>
    
  </DialogTrigger>
              <DialogContent className='mb-8 flex h-[calc(100vh-2rem)] min-w-[calc(100vw-2rem)] flex-col justify-between gap-0 p-0'>
                 <ScrollArea className='flex flex-col justify-between overflow-hidden'>
                  <DialogHeader className='contents space-y-0 text-left'>
                    <DialogTitle className='px-6 pt-6'>Locate your Office</DialogTitle>
                      <DialogDescription render={<div className='p-6' />}>
                        <OfficeLocationPicker
                          selectedPosition={selectedPosition}
                          onLocationSelect={(lat, lng) => {
                            setOffice({ lat, lng });
                            setSelectedPosition([lat, lng]);
                          }}
                        />
                        
                              

                              <InputGroup className="mt-4">
        <InputGroupAddon >
          <SearchIcon className='size-4' />
          <span className='sr-only'>Search</span>
        </InputGroupAddon>
        <InputGroupInput
          type='search'
          placeholder='Search...'
          value={query}
          onChange={e => searchOffice(e.target.value)}
          className='[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none '
        />
        <InputGroupAddon align='inline-end' className='text-muted-foreground pointer-events-none'>
          {isLoading && (
            <>
              <LoaderCircleIcon className='size-4 animate-spin' />
              <span className='sr-only'>Loading...</span>
            </>
          )}
        </InputGroupAddon>
      </InputGroup>
                        <ScrollArea className="h-[20%]">
                          <div className=" border p-4  border-t-0 flex flex-col gap-4">
                          {results.map((office: any) => (
                          <div
                          className="border-b pb-2"
                            key={office.place_id}
                            onClick={() => selectOffice(office)}
                          >
                            {office.display_name}
                          </div>
                        ))}
                        </div>
                        </ScrollArea>

                        <h3>Latitude: {office.lat}</h3>
                        
                              <h3>Longitude: {office.lng}</h3>
                        
                      </DialogDescription>
                  </DialogHeader>
                 </ScrollArea>
                 <DialogFooter className='m-0 px-6 sm:justify-end'>
          <DialogClose render={<Button variant='outline' />}>
            <ChevronLeftIcon />
            Back
          </DialogClose>
          <Button type='button' variant={"default"} onClick={handleSaveOffice}>Save Office</Button>
        </DialogFooter>
              </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  )
}
