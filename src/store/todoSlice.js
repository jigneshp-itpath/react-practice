import { createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    list: [],
  },
  reducers: {
    setTodoState(state, action) {
      state.list.push(action.payload);
    },      
    getTodoState(state) {
      return state.list;
    },  
    deleteTodoState(state, action) {
      state.list = state.list.filter((_, index) => index !== action.payload);
    }
  },
});

export const { setTodoState, getTodoState, deleteTodoState } = todoSlice.actions;
export default todoSlice.reducer;