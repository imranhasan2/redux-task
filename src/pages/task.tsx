import { AddModalTask } from "@/components/module/task/AddModalTask";
import TaskCard from "@/components/module/task/TaskCard";
import { selectTask } from "@/features/task/taskSlice";
import { useSelector } from "react-redux";

const Task = () => {
  const tasks = useSelector(selectTask);
  console.log(tasks);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex justify-between items-center mt-3">
        <h1>Task</h1>
        <AddModalTask />
      </div>
      <div className="mt-5 space-y-5">
        {tasks.map((task) => (
          <TaskCard task={task} key={task?.id} />
        ))}
      </div>
    </div>
  );
};

export default Task;
