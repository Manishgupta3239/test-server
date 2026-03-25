import express from "express";
import router from "./routes/authroutes.js";
import { connectDb } from "./connections/db/connect.js";
import dotenv from "dotenv";
import { loginLimiter } from "./middlewares/rateLimiter.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT   ;
// const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/auth", router);
app.get("/",  (req,res)=>{
  console.log(PORT);
  res.send(`Hello paaji  Server is running on port ${PORT}`);
  //  res.send(`Handled by ${process.pid}`);
})


async function startServer() {
  try {
    await connectDb();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();