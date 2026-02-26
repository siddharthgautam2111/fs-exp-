import { useDispatch } from 'react-redux';
import { toggleStatus, deleteTask } from '../slices/todoSlice';
import './TaskItem.css';

function TaskItem({ task }) {
  const dispatch = useDispatch();

  const handleToggleStatus = () => {
    dispatch(toggleStatus(task.id));
  };

  const handleDeleteTask = () => {
    dispatch(deleteTask(task.id));
  };

  return (
    <div className={`task-item ${task.status === 'Done' ? 'completed' : ''}`}>
      <div className="task-content">
        <span className="task-title">{task.title}</span>
        <span className={`task-status ${task.status.toLowerCase()}`}>
          {task.status}
        </span>
      </div>
      <div className="task-actions">
        <button
          onClick={handleToggleStatus}
          className={`toggle-btn ${task.status === 'Done' ? 'done' : 'pending'}`}
        >
          {task.status === 'Done' ? 'Mark Pending' : 'Mark Done'}
        </button>
        <button onClick={handleDeleteTask} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
