function TaskItem({ task, deleteTask, toggleComplete }) {
  return (
    <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow hover:shadow-md transition">

      <div>
        <h3
          className={`font-semibold ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </h3>

        <p className="text-sm text-gray-500">
          Priority: {task.priority}
        </p>
      </div>

      <div className="flex gap-2">

        <button
          onClick={() => toggleComplete(task.id)}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          ✓
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          ✕
        </button>

      </div>

    </div>
  );
}

export default TaskItem;