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
    const city = req.query.city as string;
    const budget = req.query.budget as string;
    const type = req.query.type as string;

    const filter: any = {};
    if (city) filter.city = new RegExp(`^${city}$`, 'i');
    if (type) {
      if (type.toLowerCase() === 'pg/apartment' || type.toLowerCase() === 'any type') {
        // do nothing or match both
      } else {
        filter.propertyType = new RegExp(`^${type}$`, 'i');
      }
    }
    
    if (budget) {
      if (budget === 'Under 10k') {
        filter.price = { $lt: 10000 };
      } else if (budget === '10k - 20k') {
        filter.price = { $gte: 10000, $lte: 20000 };
      } else if (budget === '20k - 30k') {
        filter.price = { $gte: 20000, $lte: 30000 };
      } else if (budget === '30k+') {
        filter.price = { $gte: 30000 };
      }
    }

    const properties = await Property.find(filter).select(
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