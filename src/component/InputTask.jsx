import React, { useState } from "react";
import { RiDeleteBin5Fill } from "react-icons/ri";

const InputTask = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const onSubmitHandeler = (e) => {
    e.preventDefault();
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
    }
    setTask("");
  };
  const handelDelet = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);

    setTasks(newTasks);
  };
  return (
    <div>
      <div className="border-b-2 border-gray-300  lg:w-3/12 mx-auto p-5">
        <form
          onSubmit={onSubmitHandeler}
          className="border-orange-700  w-full flex items-center justify-center"
        >
          <input
            className="w-[80%] h-16 border-none rounded-l-sm bg-gray-100 px-2 "
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Input your task"
            required
          />

          <input
            className="bg-gray-400 hover:bg-gray-600 hover:font-bold rounded-r-sm hover:text-white transition-all duration-200 w-[20%] h-16"
            type="submit"
            value="Add"
          />
        </form>
      </div>
      <div className=" lg:w-3/12 mx-auto p-5">
        {tasks.map((p, index) => (
          <div
            className="flex items-center justify-between border-2 border-gray-300 rounded-xl
           px-4 py-3 mt-2 "
          >
            <p className="text-xl" key={index}>
              {index + 1}
              {"."} {p}
            </p>
            <div
              onClick={() => handelDelet(index)}
              className="text-2xl cursor-pointer"
            >
              <RiDeleteBin5Fill></RiDeleteBin5Fill>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InputTask;
