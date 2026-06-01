const TaskItem = ({ task, onEdit, onDelete }) => {
  const statusColors = {
    pending: "#f0ad4e",
    "in-progress": "#5bc0de",
    completed: "#5cb85c",
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="task-item">
      <div className="task-info">
        <h4>{task.title}</h4>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <span
            className="status-badge"
            style={{ backgroundColor: statusColors[task.status] || "#999" }}
          >
            {task.status}
          </span>
          {task.createdAt && (
            <span className="task-date">{formatDate(task.createdAt)}</span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button className="btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
