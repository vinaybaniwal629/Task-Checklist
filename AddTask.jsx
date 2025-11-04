import { useState } from "react";

function Addtask({ newTask }) {
  const [nextTaskName, setNewTaskName] = useState("");
  const [nextDueDate, setNewDueDate] = useState("");

  const handleAddTask = () => {
    newTask(nextTaskName, nextDueDate);
    setNewTaskName("");
    setNewDueDate("");
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-6">
          <input
            type="text"
            placeholder="Add your task"
            value={nextTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            value={nextDueDate}
            onChange={(e) => setNewDueDate(e.target.value)}
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success"
            onClick={handleAddTask}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default Addtask;
