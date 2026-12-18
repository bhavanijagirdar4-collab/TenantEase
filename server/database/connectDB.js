
import mongoose from "mongoose";
import dns from "node:dns";

// Use the DNS server that successfully resolved MongoDB Atlas
dns.setServers(["10.104.120.188"]);

const connectDB = async (url) => {
  if (!url) {
    throw new Error("MONGO_URI is missing from the .env file");
  }

  mongoose.set("strictQuery", true);

  await mongoose.connect(url);

  console.log("Database connected successfully");
};

export default connectDB;
