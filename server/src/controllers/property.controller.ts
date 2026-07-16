import type { Request, Response } from "express";
import Property from "../models/property.model.ts"

export const getProperties = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const properties = await Property.find().select(
      "title propertyType city locality price images rating status featured"
    );

    res.status(200).json({
      success: true,
      count: properties.length,
      data: properties,
    });
  } catch (error) {
    console.error("Error fetching properties:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch properties",
    });
  }
};