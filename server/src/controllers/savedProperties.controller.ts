import type { Request, Response } from "express";
import mongoose from "mongoose";
import {SavedProperty} from "../models/saved-properties.model.ts";
import Property from "../models/property.model.ts";

export const saveProperty = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const propertyId = req.params.propertyId as string;

    // Check authentication
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.user.userId;

    // Validate property ID
    if (!mongoose.Types.ObjectId.isValid(propertyId)) {
      res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
      return;
    }

    // Check if property exists
    const property = await Property.findById(propertyId);

    if (!property) {
      res.status(404).json({
        success: false,
        message: "Property not found",
      });
      return;
    }

    // Check if already saved
    const alreadySaved = await SavedProperty.findOne({
      user: userId,
      property: propertyId,
    });

    if (alreadySaved) {
      res.status(409).json({
        success: false,
        message: "Property already saved",
      });
      return;
    }

    // Save property
    const savedProperty = await SavedProperty.create({
      user: userId,
      property: propertyId,
    });

    res.status(201).json({
      success: true,
      message: "Property saved successfully",
      data: savedProperty,
    });
  } catch (error) {
    console.error("Save Property Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getSavedProperties = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const userId = req.user.userId;

    const savedProperties = await SavedProperty.find({
      user: userId,
    }).populate("property");

    res.status(200).json({
      success: true,
      count: savedProperties.length,
      data: savedProperties,
    });
  } catch (error) {
    console.error("Get Saved Properties Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



export const removeSavedProperty = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const propertyId = req.params.propertyId as string;
    const userId = req.user.userId;

    // Validate property ID
    if (!mongoose.Types.ObjectId.isValid(propertyId)) {
      res.status(400).json({
        success: false,
        message: "Invalid property ID",
      });
      return;
    }

    // Find and delete the saved property
    const deleted = await SavedProperty.findOneAndDelete({
      user: userId,
      property: propertyId,
    });

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Saved property not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Property removed from saved list",
    });
  } catch (error) {
    console.error("Remove Saved Property Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const toggleSavedProperty = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const propertyId = req.params.propertyId as string;
    const userId = req.user.userId;

    const existing = await SavedProperty.findOne({
      user: userId,
      property: propertyId,
    });

    if (existing) {
      await existing.deleteOne();

      res.status(200).json({
        success: true,
        saved: false,
        message: "Property removed from saved list",
      });
      return;
    }

    await SavedProperty.create({
      user: userId,
      property: propertyId,
    });

    res.status(201).json({
      success: true,
      saved: true,
      message: "Property saved successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};