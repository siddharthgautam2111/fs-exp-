import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';

function PendingTasks() {
  return (
    <>
      <TaskInput />
      <TaskList filter="pending" />
    </>
  );
}

export default PendingTasks;
