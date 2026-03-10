import { useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

function TaskManager() {

  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  // Delete task
  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
  };

  // Toggle complete / incomplete
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div>

      {/* Add Task Form */}
      <AddTaskForm addTask={addTask} />

      {/* Task Stats */}
      <div className="flex justify-between mt-6 text-gray-600 text-sm">
        <p>Total Tasks: {tasks.length}</p>
        <p>Completed: {completedCount}</p>
      </div>

      {/* Task List */}
      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
      />

    </div>
  );
}

export default TaskManager;