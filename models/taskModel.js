const db = require("../config/db");



const createTask = (task,userId, callback) => {
  const sql = "INSERT INTO tasks (task_text, completed, user_id) VALUES (?, 0, ?)";
  const values = [task,userId];

  db.query(sql, values, (err, result) => {
    if (err) {
      return callback(err, null);
    }

    return callback(null, result);
  });
};



const getTasks = (userId, callback) => {
  const sql = 'SELECT * FROM tasks WHERE user_id = ?';
  const values = [userId]

  db.query(sql,values, (err, result) => {
    if(err) {
      return callback(err, null);
    }

    return callback(null, result);
  })
}

const deleteTask = (id,userId, callback) => {
  const sql = "DELETE FROM tasks WHERE id = ? AND user_id = ?";
  const values = [id,userId]

  db.query(sql, values, (err, result) => {
   if(err) {
    return callback(err, null);
   }

   return callback(null, result);
});
}

const updateTask = (task, id,userId, callback) => {
  const sql = "UPDATE tasks SET task_text = ? WHERE id = ? AND user_id = ?";
  const values = [task, id, userId];

  db.query(sql, values, (err, result) => {
    if (err) {
      return callback(err, null);
    }

    return callback(null, result);
  })
}

const toggleComplete = (completed, taskId, userId, callback) => {
    const sql = "UPDATE tasks SET completed = ? WHERE id = ? AND user_id = ?";
    const values = [completed,taskId,userId];

    db.query(sql, values, (err, result) => {
      if(err) {
        return callback(err, null);
      }

      return callback(null, result);
    })

};

module.exports = {
  createTask,
  getTasks,
  deleteTask,
  updateTask,
  toggleComplete
}