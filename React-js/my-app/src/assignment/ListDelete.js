import React, { useState, useCallback, memo } from "react";

const TaskItem = memo(({ task, deleteItem }) => (
  <div>
    {task.name} <button onClick={() => deleteItem(task.id)}>Delete</button>
  </div>
));

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Biswajita" },
    { id: 2, name: "mamuni" },
    { id: 3, name: "Dash" },
  ]);

  const deleteItem = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id!== id));
  }, []);

  return (
    <div>
      <h2>Task List</h2>
      {tasks.map(t => <TaskItem key={t.id} task={t} deleteItem={deleteItem} />)}
    </div>
  );
};
export default TaskList;