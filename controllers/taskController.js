const TaskModel = require("../models/taskModel");

const createTask = (req, res) => {
  const { task_text } = req.body;
  const userId = req.user.id;
  

  if (!task_text) {
    return res.status(400).json({
      message: "task_text is required",
    });
  };

  const task = task_text.trim();

  if (task.length === 0) {
    return res.status(400).json({
      message: "task can't be empty",
    });
  }

  if (task.length > 255) {
    return res.status(400).json({
      message: "task is too long",
    });
  }

  TaskModel.createTask(task,userId, (err, result) => {
    if(err) {

      console.log(err);
      return res.status(500).json({
        message: "internal server error"
      });
    }

    return res.status(200).json({
      taskId: result.insertId,
      text: task,
      isCompleted: false
    });

  })
 
};

const getTasks = (req, res) => {
  const userId = req.user.id;

   TaskModel.getTasks(userId, (err, result) => {
     if(err) {
       return res.status(500). json({
        message: "Internal server error"
       })
     }

     const tasks = result.map((task) => {
          return {
            taskId: task.id,
            text: task.task_text,
            isCompleted: task.completed ? true : false,
          }
     })
     
     return res.status(200).json({
        tasks: tasks,
     })
   })
}

const deleteTask = (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  TaskModel.deleteTask(id,userId, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "internal server error",
      });
    }

    if(result.affectedRows === 0) {
      return res.status(404).json({
        message: "task not found!",
      });
    }

    return res.status(200).json({
        message: "task deleted successfully!",
      });
  
});
}

const editTask = (req, res) => {
  const { task_text } = req.body;
  const { id } = req.params;
  const userId = req.user.id;

  if (!task_text) {
    return res.status(400).json({
      message: "task_text is required",
    });
  }

  const task = task_text.trim();

  if (task.length === 0) {
    return res.status(400).json({
      message: "task can't be empty",
    });
  }

  if (task.length > 255) {
    return res.status(400).json({
      message: "task is too long",
    });
  }

  TaskModel.updateTask(task, id,userId, (err, result) =>{
    if (err) {
      return res.status(500).json({
        message: "internal server error",
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "task not found!",
      });
    }

    return res.status(200).json({
      taskId: Number(id),
      text: task,
    });
  })
}

const toggleComplete = (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const userId = req.user.id;

  if (typeof completed !== "boolean") {
    return res.status(400).json({
      message: "completed must be a boolean.",
    });
  }

  TaskModel.toggleComplete(completed,id,userId, (err, result) => {
    if(err) {
      return res.status(500).json({
        message: "Internal server error."
      })
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    return res.status(200).json({
      message: "Task updated successfully."
    })
  })
}

module.exports = {
  createTask,
  getTasks,
  deleteTask,
  editTask,
  toggleComplete
};
  
