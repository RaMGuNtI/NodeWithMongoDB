import express from 'express';
import {
  createStudent,
  getAllStudents,
  getStudentByName,
} from '../controller/studentController.js';

const router = express.Router();
router.post('/create', createStudent);
router.get('/getstudents', getAllStudents);
router.get('/getstudentbyname', getStudentByName);
export default router;
