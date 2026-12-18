const express = require('express');

const router = express.Router();

const {
    createTask, 
    getTasks, 
    deleteTask, 
    editTask, 
    toggleComplete} = require('../controllers/taskController')
const { authenticateUser } = require('../middleware/authMiddleware')

router.post('/',authenticateUser, createTask)
router.get('/',authenticateUser, getTasks)
router.delete("/:id",authenticateUser, deleteTask);
router.put("/:id",authenticateUser, editTask)
router.patch("/:id/complete", authenticateUser, toggleComplete);


module.exports = router