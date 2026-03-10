import TaskManager from "./components/TaskManager";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center p-10">
      
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-3xl">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Task Manager
        </h1>

        <TaskManager />

      </div>

    </div>
  );
}

export default App;