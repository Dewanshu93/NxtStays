import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import LoadingScreen from "@/components/LoadingScreen";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { MagicCard } from "@/components/ui/magic-card";

import {
  getSavedProperties,
  toggleSavedProperty,
} from "@/services/savedProperties.service";

interface Property {
  _id: string;
  images: string[];
  title: string;
  rating: number;
  city: string;
  locality: string;
  propertyType: string;
  price: number;
}

interface SavedProperty {
  _id: string;
  property: Property;
}

export default function SavedPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [savedProperties, setSavedProperties] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const fetchSavedProperties = async () => {
    try {
      const res = await getSavedProperties();

      const saved: SavedProperty[] = res.data;

      setProperties(saved.map((item) => item.property));

      setSavedProperties(
        new Set(saved.map((item) => item.property._id))
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to load saved properties");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    
    if (!user) {
      navigate("/login");
      return;
    }
    fetchSavedProperties();
  }, [user, authLoading, navigate]);

  const handleSave = async (propertyId: string) => {
    try {
      const res = await toggleSavedProperty(propertyId);

      if (res.saved) {
        setSavedProperties((prev) => new Set(prev).add(propertyId));
        toast.success("Property saved successfully!");
      } else {
        setSavedProperties((prev) => {
          const updated = new Set(prev);
          updated.delete(propertyId);
          return updated;
        });

        setProperties((prev) =>
          prev.filter((property) => property._id !== propertyId)
        );

        toast.info("Property removed from saved list.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  if (loading || authLoading) {
    return (
      <LoadingScreen message="Loading your saved properties..." />
    );
  }

  if (properties.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        No saved properties found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full p-6">
      {properties.map((property) => {
        const isSaved = savedProperties.has(property._id);

        return (
          <MagicCard
            key={property._id}
            className="rounded-2xl relative"
            gradientColor="#D9D9D955"
          >
            <button
              onClick={() => handleSave(property._id)}
              className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow hover:scale-110 transition"
            >
              <Heart
                size={22}
                className={`transition ${
                  isSaved
                    ? "fill-red-500 text-red-500"
                    : "text-gray-500"
                }`}
              />
            </button>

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
                  ₹{property.price}
                </p>

                <Button variant="secondary" size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </MagicCard>
        );
      })}
    </div>
  );
}