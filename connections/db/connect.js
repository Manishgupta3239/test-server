import mongoose from "mongoose";

export async function connectDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ Database connected");
    console.log("📦 DB Name:", mongoose.connection.name);

  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
}