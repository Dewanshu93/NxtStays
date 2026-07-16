import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: String,

  propertyType: String,

  gender: String,

  city: String,

  locality: String,

  address: String,

  price: Number,

  deposit: Number,

  brokerage: Number,

  furnishing: String,

  sharing: String,

  availableRooms: Number,

  amenities: [String],

  nearbyPlaces: [String],

  images: [String],

  latitude: Number,

  longitude: Number,

  rating: Number,

  reviews: Number,

  ownerName: String,

  ownerPhone: String,

  isVerified: {
    type: Boolean,
    default: false,
  },

  status: {
    type: String,
    enum: ["Available", "Occupied"],
    default: "Available",
  },

  featured: {
    type: Boolean,
    default: false,
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
}, {
  timestamps: true,
});

export default mongoose.model("Property", propertySchema);