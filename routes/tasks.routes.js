import express from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  markAsCompleted
} from "../controller/task.controller.js";

const router = express.Router();



router.post("/", createTask);


router.get("/", getAllTasks);


router.get("/:id", getTaskById);


router.put("/:id", updateTask);


router.delete("/:id", deleteTask);

router.patch("/:id/complete", markAsCompleted);


export default router;