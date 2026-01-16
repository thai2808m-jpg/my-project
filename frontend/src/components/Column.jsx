import { Droppable } from "@hello-pangea/dnd";
import Task from "./Task";
import axios from "../api/axios";

function Column({ status, tasks, projectId, isAdmin }) {
  const addTask = async () => {
    if (!isAdmin) return;

    const title = prompt("Task name");
    if (!title) return;

    await axios.post("/tasks", {
      title,
      status,
      project: projectId,
      order: tasks.length,
    });
  };

  return (
    <div className="w-64 bg-gray-100 rounded-lg p-3">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-semibold uppercase text-gray-700">
          {status}
        </h3>

        {isAdmin && (
          <button
            onClick={addTask}
            className="text-xs px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            + Task
          </button>
        )}
      </div>

      <Droppable droppableId={status}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="min-h-[80px]"
          >
            {tasks.map((task, index) => (
              <Task
                key={task._id}
                task={task}
                index={index}
                isAdmin={isAdmin}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default Column;
