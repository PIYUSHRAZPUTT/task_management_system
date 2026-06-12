import db from "../models/index.js";
const { Task, User, Project } = db;

export const createTask = async (req, res) => {
  try {
    const body = req.body || {};
    const { title = "", createdBy = null, project_Id = null } = body;
    if (!title || !createdBy || !project_Id) {
      return res.status(404).json({
        message: "title, project_Id, createdBy are required !",
      });
    }

    const user = await User.findById(createdBy);
    if (!user) {
      return res.status(404).json({
        message: "No such user exist",
      });
    }
    const project = await Project.findById(project_Id);
    if (!project) {
      return res.status(404).json({
        message: "No such project exist",
      });
    }

    const allowedBody = {
      title: true,
      description: true,
      createdBy: true,
      project_Id: true,
      status: true,
      assignTo: true,
    };

    const payLoad = {};
    for (const key in body) {
      if (allowedBody[key]) {
        payLoad[key] = body[key];
      }
    }
    const task = await Task.create(payLoad);
    return res.status(201).json({
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const allTasks = await Task.find({}).populate("createdBy");
    return res.status(200).json({
      message: "Fetched all task successfully",
      allTasks,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const body = req.body || {};
    const task_Id = req.params.id;
    if (!task_Id) {
      return res.status(400).json({
        message: "Task id is required",
      });
    }
    const allowedBody = {
      title: true,
      description: true,
      createdBy: true,
      status: true,
      assignTo: true,
    };

    const payLoad = {};
    for (const key in body) {
      if (allowedBody[key]) {
        payLoad[key] = body[key];
      }
    }
    const task = await Task.findByIdAndUpdate(
      task_Id,
      {
        ...payLoad,
      },
      { new: true },
    );
    if (!task) {
      return res.status(400).json({
        message: "Task is required",
      });
    }

    return res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task_Id = req.params.id;
    if (!task_Id) {
      return res.status(400).json({
        message: "Task id is required",
      });
    }

    const task = await Task.findByIdAndDelete(task_Id);

    return res.status(200).json({
      message: "Task deleted successfully",
      task,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};
