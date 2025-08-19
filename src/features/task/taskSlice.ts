import type { RootState } from "@/store/store";
import type { ITask } from "@/type";
import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
  tasks: ITask[];
}

const initialState: InitialState = {
  tasks: [
    {
      id: "023094",
      title: "initialize frontend",
      description: "create home page and routing",
      dueDate: "2025-11",
      isComplete: false,
      priority: "High",
    },
    {
      id: "023095",
      title: "create github repo",
      description: "create a branch",
      dueDate: "2025-11",
      isComplete: false,
      priority: "Medium",
    },
  ],
};

const todoSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
});
export const selectTask = (state: RootState) => {
  return state.todo.tasks;
};
export default todoSlice.reducer;
