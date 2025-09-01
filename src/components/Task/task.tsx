import { useTaskStore } from "../../lib/store.tsx";
import { ITaskData } from "../../types/form.types.ts";
import CheckIcon from "@mui/icons-material/Check";

export default function task() {
  const { tasks, toggleCompleted, deleteAll } = useTaskStore();

  const complited = tasks.reduce(
    (acc: number, task) => (acc += task.completed ? 1 : 0),
    0
  );
  const uncomplited = tasks.length - complited;

  return (
    <div className="flex flex-col items-center justify-center p-4 space-x-2 mb-4 bg-white overflow-scroll-y w-1/2`">
      <h1 className="text-center font-bold text-2xl">Ваши задачи</h1>
      {tasks.map((task: ITaskData) => (
        <div
          key={`task-${task.id}`}
          className={`flex items-center justify-between p-4 mb-4 rounded-lg shadow transition-all duration-300 ${
            task.completed
              ? "bg-gray-100 border border-gray-200 text-gray-500"
              : "bg-white border border-gray-200 text-gray-800"
          }`}
        >
          <div className="flex-1">
            <h2
              className={`font-semibold text-lg break-words ${
                task.completed ? "line-through" : ""
              }`}
            >
              {task.title}
            </h2>
            <p
              className={`text-sm break-words ${
                task.completed ? "line-through" : ""
              }`}
            >
              {task.description}
            </p>
          </div>

          <button
            onClick={() => toggleCompleted(task.id)}
            className={`ml-4 p-2 rounded-full border transition-all ${
              task.completed
                ? "border-green-300 bg-green-50 text-green-500"
                : "border-gray-300 bg-gray-50 text-gray-400 hover:bg-gray-100"
            }`}
          >
            <CheckIcon className="w-5 h-5" />
          </button>
        </div>
      ))}
      <div className="flex flex-col gap-3 p-6 bg-gray-50 rounded-lg shadow-inner">
        <p className="text-center text-lg font-semibold text-gray-700 py-2 px-4 bg-white rounded-md shadow-sm">
          осталось задач:{" "}
          <span className="text-blue-600 font-bold">{uncomplited}</span>
        </p>

        <p className="py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors shadow-sm font-medium">
          общий список:{" "}
          <span className="bg-blue-700 text-white py-0.5 px-2 rounded-full text-sm">
            {tasks.length}
          </span>
        </p>

        <p className="py-2 px-4 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors shadow-sm font-medium">
          не выполненные задачи:{" "}
          <span className="bg-yellow-700 text-white py-0.5 px-2 rounded-full text-sm">
            {uncomplited}
          </span>
        </p>

        <p className="py-2 px-4 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors shadow-sm font-medium">
          выполненные задачи:{" "}
          <span className="bg-green-700 text-white py-0.5 px-2 rounded-full text-sm">
            {complited}
          </span>
        </p>

        <button
          onClick={() => deleteAll()}
          className="py-2 px-4 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors shadow-sm font-medium mt-2"
        >
          удалить все задачи
        </button>
      </div>
    </div>
  );
}
