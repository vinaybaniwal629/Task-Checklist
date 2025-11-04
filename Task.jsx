function Task({ task, duedate, removeTask }) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-6">{task}</div>
        <div className="col-4">{duedate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => removeTask(task)}
          >
            Delete once completed
          </button>
        </div>
      </div>
    </div>
  );
}

export default Task;
