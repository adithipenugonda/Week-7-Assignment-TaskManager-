import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div className="mt-6 space-y-4">

      {tasks.length === 0 ? (
        <p className="text-center text-gray-400">
          No tasks available
        </p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
          />
        ))
      )}

    </div>
  );
}

export default TaskList;