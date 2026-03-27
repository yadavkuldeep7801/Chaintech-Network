import dotenv from "dotenv";
import app from "./routes/app.js";
import { connectDB } from "./db/db.config.js";

dotenv.config();

// connect database
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});