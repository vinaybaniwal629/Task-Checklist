import Task from "./Task";
const Tasks = ({ tasks, removeTask }) => {
  return (
    <div className="tasks-container">
      {tasks.map((task, index) => (
        <Task
          key={index}
          task={task.previousTask}
          duedate={task.duedate}
          removeTask={removeTask}
        />
      ))}
    </div>
  );
};

export default Tasks;
