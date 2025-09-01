import React from "react";
import toast, { Toaster } from "react-hot-toast";
import Task from "../Task/task.tsx";
import { useTaskStore } from "../../lib/store.tsx";

export default function Form() {
  const { tasks, createTask } = useTaskStore();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.target as HTMLFormElement;

    const formData = new FormData(form);
    if (!formData.get("title")) {
      toast.error("Введите название задачи");
      return;
    }

    toast.success("Задача добавлена");

    form.reset();

    createTask({
      title: (formData.get("title") || "") as string,
      description: (formData.get("description") || "") as string,
      completed: false,
      deadline: (formData.get("deadline") || new Date()) as Date,
    });
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 space-x-2">
      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row items-center justify-center gap-2 p-4 mb-4"
      >
        <input
          name="title"
          type="text"
          placeholder="Введите вашу задачу"
          className="w-50 border-3 border-gray-300 rounded-md p-2  focus:ring-blue-900"
        />
        <textarea
          name="description"
          placeholder="Введите вашу задачу"
          className="w-50 border-3 border-gray-300 rounded-md p-2  focus:ring-blue-900"
        ></textarea>
        <input
          name="deadline"
          type="datetime-local"
          placeholder="Введите вашу задачу"
          className="w-50 border-3 border-gray-300 rounded-md p-2  focus:ring-blue-900"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Добавить задачу
        </button>
      </form>
      <Toaster position="top-right" reverseOrder={false} />
      {tasks.length > 0 ? <Task /> : null}
    </div>
  );
}
