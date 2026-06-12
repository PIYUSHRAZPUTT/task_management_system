import db from "../models/index.js";
const { Project, User } = db;

export const createProject = async (req, res) => {
  try {
    const body = req.body || {};
    const { title = "", createdBy = null } = body;
    if (!title || !createdBy) {
      return res.status(404).json({
        message: "title and createdBy is required !",
      });
    }

    const user = await User.findById(createdBy);
    if (!user) {
      return res.status(404).json({
        message: "No such user exist",
      });
    }

    const allowedBody = {
      title: true,
      description: true,
      createdBy: true,
      teamMembers: true,
    };

    const payLoad = {};
    for (const key in body) {
      if (allowedBody[key]) {
        payLoad[key] = body[key];
      }
    }
    const project = await Project.create(payLoad);
    return res.status(201).json({
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const getProjects = async (req, res) => {
  try {
    const allProjects = await Project.find({})
      .populate("createdBy")
      .populate("teamMembers");
    return res.status(200).json({
      message: "Fetched all project successfully",
      allProjects,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const body = req.body || {};
    const project_Id = req.params.id;
    if (!project_Id) {
      return res.status(400).json({
        message: "Project id is required",
      });
    }
    const allowedBody = {
      title: true,
      description: true,
      createdBy: true,
      teamMembers: true,
    };

    const payLoad = {};
    for (const key in body) {
      if (allowedBody[key]) {
        payLoad[key] = body[key];
      }
    }
    const project = await Project.findByIdAndUpdate(
      project_Id,
      {
        ...payLoad,
      },
      { new: true },
    );
    if (!project) {
      return res.status(400).json({
        message: "Project is required",
      });
    }

    return res.status(200).json({
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};


export const deleteProject= async(req,res)=>{
   try {
      const project_Id = req.params.id;
    if (!project_Id) {
      return res.status(400).json({
        message: "Project id is required",
      });
    }

     const project = await Project.findByIdAndDelete(project_Id);
     
    return res.status(200).json({
      message: "Project deleted successfully",
      project,
    });

   } catch (error) {
     console.log("Internal Error:", error);
    return res.status(500).json({
      message: error.message,
    });
   }
}