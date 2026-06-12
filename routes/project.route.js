import express from 'express';
import { createProject, deleteProject, getProjects, updateProject } from '../controllers/project.controller.js';

const router= express.Router();

router.post('/create-project', createProject);

router.get("/get-projects", getProjects)

router.put('/update-project/:id', updateProject);

router.delete('/delete-project/:id', deleteProject);

export default router;