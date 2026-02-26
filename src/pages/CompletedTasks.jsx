import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';

function CompletedTasks() {
  return (
    <>
      <TaskInput />
      <TaskList filter="completed" />
    </>
  );
}

export default CompletedTasks;
