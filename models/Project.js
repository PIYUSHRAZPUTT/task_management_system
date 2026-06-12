import mongoose from "mongoose";
const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required:true
  },
  status: {
    type: String,
  },
  teamMembers: {
    type: mongoose.Schema.ObjectId,
    ref: "user",
  },
});

const Project = mongoose.model("Project", projectSchema);

export default Project;
