import mongoose from "mongoose";
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  project_Id:{
    type: mongoose.Schema.ObjectId,
    ref: "Project",
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
  status: {
    type: String,
    default:"Pending",
  },
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: "user",
  },
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
