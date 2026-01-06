






import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  return (
    <>
      <h1>Todo App</h1>

      <input
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        onClick={() => {
          setTasks([...tasks, task]);
          setTask("");
        }}
      >
        Add Task
      </button>

      {tasks.map((t, index) => (
        <div key={index}>
          {t}
          <button
            onClick={() =>
              setTasks(tasks.filter((_, i) => i !== index))
            }
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

export default App;
