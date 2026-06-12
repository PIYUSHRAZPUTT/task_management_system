import express from 'express';
import { createUserController, getAllUser } from '../controllers/user.controller.js';
const router= express.Router();


router.post('/create-user', createUserController);
router.get('/get-users', getAllUser);

export default router;

