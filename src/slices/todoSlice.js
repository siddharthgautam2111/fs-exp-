import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Add a new task
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        title: action.payload,
        status: 'Pending',
      };
      state.tasks.push(newTask);
    },

    // Toggle task status between "Pending" and "Done"
    toggleStatus: (state, action) => {
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.status = task.status === 'Pending' ? 'Done' : 'Pending';
      }
    },

    // Delete a task
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
  },
});

export const { addTask, toggleStatus, deleteTask } = todoSlice.actions;
export default todoSlice.reducer;
