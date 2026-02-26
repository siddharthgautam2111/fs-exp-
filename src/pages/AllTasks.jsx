import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';

function AllTasks() {
  return (
    <>
      <TaskInput />
      <TaskList filter="all" />
    </>
  );
}

export default AllTasks;
