import { useState } from "react";

function AddTaskForm({ addTask }) {

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (title.trim().length < 3) {
      setError("Title must be at least 3 characters");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      priority: priority,
      completed: false
    };

    addTask(newTask);

    // Clear form
    setTitle("");
    setPriority("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      {/* Task Title */}
      <input
        type="text"
        placeholder="Enter task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400 outline-none"
      />

      {/* Error message */}
      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}

      {/* Priority */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full border rounded-lg p-2"
      >
        <option value="">Select Priority</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
      >
        Add Task
      </button>

    </form>
  );
}

export default AddTaskForm;