import type { Request, Response } from "express";
import Property from "../models/property.model.ts"
import { calculateDistance } from "../utils/distance.ts";

export const getProperties = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const officeLat = Number(req.query.officeLat);
const officeLng = Number(req.query.officeLng);
    const properties = await Property.find().select(
      "title propertyType city locality price images rating status featured latitude longitude"
    );

    const propertiesWithDistance = properties.map((property) => {
  const propertyObj = property.toObject();
  console.log({
  officeLat,
  officeLng,
  propertyLat: propertyObj.latitude,
  propertyLng: propertyObj.longitude,
});

  return {
    ...propertyObj,
    distance: calculateDistance(
      officeLat,
      officeLng,
      propertyObj.latitude,
      propertyObj.longitude
    ),
  };
});

res.status(200).json({
  success: true,
  count: propertiesWithDistance.length,
  data: propertiesWithDistance,
});
  } catch (error) {
    console.error("Error fetching properties:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch properties",
    });
  }
};