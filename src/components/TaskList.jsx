import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';
import './TaskList.css';

function TaskList({ filter = 'all' }) {
  const tasks = useSelector((state) => state.todos.tasks);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return task.status === 'Pending';
    if (filter === 'completed') return task.status === 'Done';
    return true; // 'all'
  });

  return (
    <div className="task-list-container">
      {filteredTasks.length === 0 ? (
        <p className="empty-message">
          {filter === 'pending' && 'No pending tasks!'}
          {filter === 'completed' && 'No completed tasks yet.'}
          {filter === 'all' && 'No tasks yet. Add one to get started!'}
        </p>
      ) : (
        <ul className="task-list">
          {filteredTasks.map((task) => (
            <li key={task.id}>
              <TaskItem task={task} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
