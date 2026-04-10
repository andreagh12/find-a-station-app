import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Station from "./models/Station.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

app.get("/", (req, res) => {
  res.send("Stations API is running");
});

app.get("/api/stations", async (req, res) => {
  try {
    const {
      q,
      city,
      fuel,
      open24,
      carWash,
      atm,
      coffee,
      toilets,
      groceries,
      evCharging,
      truckStop,
      serviceStation,
    } = req.query;

    const filter = {};

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { city: { $regex: q, $options: "i" } },
        { address: { $regex: q, $options: "i" } },
      ];
    }

    if (city) {
      filter.city = { $regex: city, $options: "i" };
    }

    if (open24 === "true") filter.open24 = true;
    if (carWash === "true") filter.carWash = true;
    if (atm === "true") filter.atm = true;
    if (coffee === "true") filter.coffee = true;
    if (toilets === "true") filter.toilets = true;
    if (groceries === "true") filter.groceries = true;
    if (evCharging === "true") filter.evCharging = true;
    if (truckStop === "true") filter.truckStop = true;
    if (serviceStation === "true") filter.serviceStation = true;

    if (fuel === "91") {
      filter.price91 = { $ne: null, $ne: "" };
    }

    if (fuel === "95") {
      filter.price95 = { $ne: null, $ne: "" };
    }

    if (fuel === "diesel") {
      filter.priceD = { $ne: null, $ne: "" };
    }

    const stations = await Station.find(filter).sort({ id: 1 });

    res.json(stations);
  } catch (error) {
    res.status(500).json({ message: "Failed to get stations", error: error.message });
  }
});

app.get("/api/stations/:id", async (req, res) => {
  try {
    const station = await Station.findOne({ id: Number(req.params.id) });

    if (!station) {
      return res.status(404).json({ message: "Station not found" });
    }

    res.json(station);
  } catch (error) {
    res.status(500).json({ message: "Failed to get station", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});