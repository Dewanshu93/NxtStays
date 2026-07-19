import type { Request, Response } from "express";
import Property from "../models/property.model.ts"
import { calculateDistance } from "../utils/distance.ts";
import mongoose from "mongoose";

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
      propertyObj.latitude as number,
      propertyObj.longitude as number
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

export const getPropertyById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = req.params.id as string;

    // Check if id is valid Mongo ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid Property ID",
      });
      return;
    }

    const property = await Property.findById(id);

    if (!property) {
      res.status(404).json({
        success: false,
        message: "Property not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};