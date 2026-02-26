import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../slices/todoSlice';
import './TaskInput.css';

function TaskInput() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (input.trim() !== '') {
      dispatch(addTask(input));
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div className="task-input-container">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter a new task..."
        className="task-input"
      />
      <button onClick={handleAddTask} className="add-btn">
        Add Task
      </button>
    </div>
  );
}

export default TaskInput;
