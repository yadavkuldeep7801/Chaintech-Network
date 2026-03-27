import { Task } from "../models/Task.model.js";



export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, category } = req.body;

    const task = await Task.create({
      title,
      description,
      dueDate,
      category
    });

    return res.status(201).json({
      success: true,
      data: task
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};



export const getAllTasks = async (req, res) => {
  try {
    const { completed, category, search } = req.query;

    let filter = {};

   
    if (completed !== undefined) {
      filter.completed = completed === "true";
    }

  
    if (category) {
      filter.category = category;
    }

    let query = Task.find(filter);

   
    if (search) {
      query = Task.find({
        $text: { $search: search }
      });
    }

    const tasks = await query.sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: task
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    });
  }
};



export const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedTask
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};



export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    });
  }
};




export const markAsCompleted = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

  
    try {
      task.markCompleted();
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    await task.save();

    return res.status(200).json({
      success: true,
      message: "Task marked as completed",
      data: task
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid ID"
    });
  }
};