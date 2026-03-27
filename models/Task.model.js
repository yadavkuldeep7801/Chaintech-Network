import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
    index: true,
    minlength: [3, "Title must be at least 3 characters"],
    validate: {
      validator: function (value) {
        return value.trim().length > 0;
      },
      message: "Title cannot be empty"
    }
  },

  description: {
    type: String,
    trim: true,
    default: ""
  },

  completed: {
    type: Boolean,
    default: false,
    index: true
  },

  dueDate: {
    type: Date,
    validate: {
      validator: function (value) {
        return !value || value > new Date();
      },
      message: "Due date must be in the future"
    }
  },

  category: {
    type: String,
    enum: ["Work", "Personal", "Study", "Other"],
    default: "Other",
    index: true
  }

}, {
  timestamps: true
});


taskSchema.methods.markCompleted = function () {
  if (this.completed) {
    throw new Error("Task already completed");
  }
  this.completed = true;
};


taskSchema.index({ title: "text", description: "text" });

export const Task = mongoose.model("Task", taskSchema);
