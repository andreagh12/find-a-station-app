import mongoose from "mongoose";
import dotenv from "dotenv";
import Station from "./models/Station.js";
import stations from "./data/stations.json" with { type: "json" };

dotenv.config();

const seedStations = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");

    await Station.deleteMany();
    await Station.insertMany(stations);

    console.log("Stations seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error.message);
    process.exit(1);
  }
};

seedStations();