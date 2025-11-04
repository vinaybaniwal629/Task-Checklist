import Appname from "./Components/AppName.jsx";
import "./App.css";
import Tasks from "./Components/Tasks.jsx";
import Addtask from "./Components/AddTask.jsx";
import { useState } from "react";
import EmptyChecklist from "./Components/emptyChecklist.jsx";

function App() {
  const [currentTasks, setTasks] = useState([]);

  const addTask = (taskName, newDueDate) => {
    const newTask = [
      ...currentTasks,
      { previousTask: taskName, duedate: newDueDate },
    ];
    setTasks(newTask);
  };

  const removeTask = (taskToRemove) => {
    const newTaskList = currentTasks.filter(
      (task) => task.previousTask !== taskToRemove
    );
    setTasks(newTaskList);
  };
  return (
    <center className="checklist-container">
      <Appname />
      <Addtask newTask={addTask} />
      <Tasks tasks={currentTasks} removeTask={removeTask} />
      <EmptyChecklist />
    </center>
  );
}
export default App;
