const express = require('express');
const router = express.Router();
const {
  createProject,
  getProjects,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
  .post(protect, createProject)
  .get(protect, getProjects);

router.get('/admin/all', protect, admin, getAllProjects);

router.route('/:id')
  .get(protect, getProjectById)
  .put(protect, updateProject)
  .delete(protect, deleteProject);

module.exports = router;
