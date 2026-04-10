import mongoose from "mongoose";

const stationSchema = new mongoose.Schema(
  {
    id: Number,
    name: String,
    city: String,
    distance: String,
    lat: Number,
    lng: Number,
    status: String,
    price91: String,
    price95: String,
    priceD: String,
    address: String,
    phone: String,
    statusDetail: String,
    queueDots: Number,
    services: [String],
    image: String,
    carWash: Boolean,
    atm: Boolean,
    coffee: Boolean,
    toilets: Boolean,
    open24: Boolean,
    groceries: Boolean,
    evCharging: Boolean,
    truckStop: Boolean,
    serviceStation: Boolean
  },
  {
    versionKey: false
  }
);

const Station = mongoose.model("Station", stationSchema);

export default Station;