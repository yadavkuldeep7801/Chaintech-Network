import express from "express";
import taskRoutes from "./tasks.routes.js";

const app = express();

app.use(express.json());

// base route
app.use("/api/tasks", taskRoutes);

export default app;